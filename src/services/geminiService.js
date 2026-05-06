// ── Gemini AI Service Layer ──
// Handles all communication with Google's Gemini API for the chatbot.
// Uses a model fallback chain to handle free-tier rate limits gracefully.

import { SYSTEM_PROMPT } from '../data/chatbotKnowledge';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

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
    return "Hey! Our AI chat isn't fully set up yet. Please reach out to us directly on WhatsApp: https://wa.me/919113085920 — we'll help you out right away! 😊";
  }

  // Add user message to history
  conversationHistory.push({
    role: 'user',
    parts: [{ text: userMessage }]
  });

  const requestBody = {
    system_instruction: {
      parts: [{ text: SYSTEM_PROMPT }]
    },
    contents: conversationHistory,
    generationConfig: {
      temperature: 0.55,
      maxOutputTokens: 300,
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
        return "We're getting a lot of messages right now! 😅 Please WhatsApp us directly for a quick response: https://wa.me/919113085920";
      }

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!aiText) {
        conversationHistory.pop();
        return "Hmm, couldn't process that. Mind trying again or hitting us up on WhatsApp? https://wa.me/919113085920 😊";
      }

      // Add AI response to history
      conversationHistory.push({
        role: 'model',
        parts: [{ text: aiText }]
      });

      return aiText;

    } catch (error) {
      // If this isn't the last model, try the next one
      if (i < MODELS.length - 1) continue;

      console.error('Gemini API error:', error);
      if (conversationHistory.length > 0 && conversationHistory[conversationHistory.length - 1].role === 'user') {
        conversationHistory.pop();
      }
      return "Oops, something went wrong on my end! 😬 Try again or reach out on WhatsApp: https://wa.me/919113085920";
    }
  }
}
