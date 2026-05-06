// ── Gemini AI Service Layer ──
// Handles all communication with Google's Gemini API for the chatbot.
// Uses a model fallback chain to handle free-tier rate limits gracefully.

import { SYSTEM_PROMPT } from '../data/chatbotKnowledge';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const WHATSAPP_LINK = 'https://wa.me/919113085920';
const PRIMARY_PHONE = '+91 91130 85920';
const MAX_HISTORY = 8;
const responseCache = new Map();

// Fallback chain — if one model is rate-limited, try the next
const MODELS = [
  'gemini-2.0-flash',       // Fastest
  'gemini-2.0-flash-lite',  // Lighter, higher free-tier limits
  'gemini-2.5-flash-lite',  // Separate quota pool
  'gemini-2.5-flash',       // Most capable fallback
];

function getApiUrl(model) {
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
}

let conversationHistory = [];

function normalizeText(text) {
  return String(text || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function trimHistory() {
  if (conversationHistory.length > MAX_HISTORY) {
    conversationHistory = conversationHistory.slice(-MAX_HISTORY);
  }
}

function getLocalResponse(userMessage) {
  const text = normalizeText(userMessage);
  if (!text) return null;

  const rules = [
    {
      test: /\b(price|cost|quote|quotation|rate|pricing|how much)\b/,
      response: `Pricing depends on the bag type, quantity, material, and customisation. For an accurate quote, please WhatsApp us: ${WHATSAPP_LINK} 😊`
    },
    {
      test: /\b(moq|min(imum)? order|minimum quantity|less than 100)\b/,
      response: `Our minimum order quantity is 100 bags. For smaller quantities, WhatsApp us and we can explore what's possible: ${WHATSAPP_LINK} 😊`
    },
    {
      test: /\b(where|location|address|factory|visit)\b/,
      response: `We're based in Bengaluru! 📍 Main factory: Modi Rd, Srinivasa Nagar, Devara Jeevanahalli, Bengaluru 560045. Map: https://maps.google.com/?q=Safina+Bags+Co,+Modi+Rd,+Srinivasa+Nagar,+Devara+Jeevanahalli,+Bengaluru,+Karnataka+560045 — walk in anytime or WhatsApp us: ${WHATSAPP_LINK}`
    },
    {
      test: /\b(whatsapp|phone|contact|call|number)\b/,
      response: `The best way to reach us is WhatsApp: ${WHATSAPP_LINK} (tap to open). You can also call ${PRIMARY_PHONE} 😊`
    },
    {
      test: /\b(sample|sampling|prototype)\b/,
      response: `Yes, we offer paid samples so you can check quality before bulk orders. WhatsApp us to get started: ${WHATSAPP_LINK} 😊`
    },
    {
      test: /\b(custom|customize|customise|branding|logo|embroidery|print|sublimation)\b/,
      response: `Yes! Full customisation is available — size, color, material, logo printing, embroidery, and more. Share your requirements on WhatsApp: ${WHATSAPP_LINK} 😊`
    },
    {
      test: /\b(delivery|shipping|ship|dispatch|pan-?india)\b/,
      response: `We ship pan-India and factory pickup is available in Bengaluru. For delivery timelines on your order, WhatsApp us: ${WHATSAPP_LINK} 😊`
    },
    {
      test: /\b(what bags|bags do you make|products|catalogue|catalog)\b/,
      response: `We make school bags, backpacks, travel bags, duffel bags, laptop bags, handbags, corporate gifting bags, and more. For specific requirements, WhatsApp us: ${WHATSAPP_LINK} 😊`
    },
    {
      test: /\b(suitcase|trolley)\b/,
      response: `We don't manufacture suitcases or trolley bags, but we make most other bag types. WhatsApp us to discuss: ${WHATSAPP_LINK} 😊`
    },
    {
      test: /\b(hours|timing|open now|closing|time)\b/,
      response: `Our team is available 9 AM–10 PM IST. You can drop a WhatsApp message anytime: ${WHATSAPP_LINK} 😊`
    },
    {
      test: /\b(bot|ai)\b/,
      response: `Yep, I'm the AI assistant for Safina Bags! For quotes or detailed requests, WhatsApp us: ${WHATSAPP_LINK} 😊`
    }
  ];

  const matched = rules.find((rule) => rule.test.test(text));
  return matched ? matched.response : null;
}

/**
 * Reset the conversation history (called when starting a new chat).
 */
export function resetConversation() {
  conversationHistory = [];
}

/**
 * Send a message to Gemini and get a response.
 * Tries multiple models in sequence if one is rate-limited.
 * @param {string} userMessage - The user's message text
 * @returns {Promise<string>} - The AI's response text
 */
export async function sendMessage(userMessage) {
  if (!API_KEY) {
    return `Hey! Our AI chat isn't fully set up yet. Please reach out to us directly on WhatsApp: ${WHATSAPP_LINK} — we'll help you out right away! 😊`;
  }

  const normalized = normalizeText(userMessage || '');
  if (responseCache.has(normalized)) {
    return responseCache.get(normalized);
  }

  const localReply = getLocalResponse(userMessage);
  if (localReply) {
    responseCache.set(normalized, localReply);
    return localReply;
  }

  // Add user message to history
  conversationHistory.push({
    role: 'user',
    parts: [{ text: userMessage }]
  });
  trimHistory();

  const requestBody = {
    system_instruction: {
      parts: [{ text: SYSTEM_PROMPT }]
    },
    contents: conversationHistory,
    generationConfig: {
      temperature: 0.55,
      maxOutputTokens: 220,
      topP: 0.85,
    }
  };

  // Try each model in the fallback chain
  for (let i = 0; i < MODELS.length; i++) {
    try {
      const response = await fetch(getApiUrl(MODELS[i]), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      // If rate-limited, try the next model
      if (response.status === 429) {
        if (i < MODELS.length - 1) continue; // Try next model
        // All models exhausted
        conversationHistory.pop();
        return `We're getting a lot of messages right now! 😅 Please WhatsApp us directly for a quick response: ${WHATSAPP_LINK}`;
      }

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!aiText) {
        conversationHistory.pop();
        return `Hmm, couldn't process that. Mind trying again or hitting us up on WhatsApp? ${WHATSAPP_LINK} 😊`;
      }

      // Add AI response to history
      conversationHistory.push({
        role: 'model',
        parts: [{ text: aiText }]
      });
      trimHistory();

      responseCache.set(normalized, aiText);

      return aiText;

    } catch (error) {
      // If this isn't the last model, try the next one
      if (i < MODELS.length - 1) continue;

      console.error('Gemini API error:', error);
      if (conversationHistory.length > 0 && conversationHistory[conversationHistory.length - 1].role === 'user') {
        conversationHistory.pop();
      }
      return `Oops, something went wrong on my end! 😬 Try again or reach out on WhatsApp: ${WHATSAPP_LINK}`;
    }
  }
}
