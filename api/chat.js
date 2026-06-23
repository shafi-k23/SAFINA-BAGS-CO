// ── Secure Gemini API Proxy ──
// Handles all communication with Gemini AI with security hardening:
// - Rate limiting (per IP, in-memory)
// - Origin validation
// - Request body sanitization (prevents prompt injection)
// - Server-enforced system prompt & generation config

import { SYSTEM_PROMPT } from '../src/data/chatbotKnowledge.js';

export const config = {
  runtime: 'edge', // Edge runtime is faster for Vercel functions
};

const API_KEY = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

const MODELS = [
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
];

// ── Allowed Origins (add your domain + local dev) ──
const ALLOWED_ORIGINS = new Set([
  'https://www.safinabags.com',
  'https://safinabags.com',
  'http://localhost:5173',   // Vite dev
  'http://localhost:4173',   // Vite preview
]);

// ── Rate Limiting (in-memory, per Edge instance) ──
// Note: Edge functions may run on multiple instances, so this provides
// per-instance protection. For stricter limits, use Vercel KV or Upstash Redis.
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 10;  // 10 requests per minute per IP

function isRateLimited(ip) {
  const now = Date.now();

  // Lazy cleanup: prevent memory leak when map grows large
  if (rateLimitMap.size > 5000) {
    for (const [key, val] of rateLimitMap) {
      if (now > val.resetAt) rateLimitMap.delete(key);
    }
  }

  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  record.count++;
  return record.count > MAX_REQUESTS_PER_WINDOW;
}

function getApiUrl(model) {
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
}

// ── Server-side generation config (clients cannot override) ──
const GENERATION_CONFIG = {
  temperature: 0.55,
  maxOutputTokens: 220,
  topP: 0.85,
};

const MAX_CONVERSATION_TURNS = 8;

export default async function handler(req) {
  // ── Method check ──
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  // ── Origin validation ──
  const origin = req.headers.get('origin') || '';
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return new Response(
      JSON.stringify({ error: 'Forbidden' }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // ── Rate limiting ──
  const clientIP = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(clientIP)) {
    return new Response(
      JSON.stringify({ error: 'Too many requests. Please try again later.' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // ── API key check ──
  if (!API_KEY) {
    return new Response(
      JSON.stringify({ error: 'API key not configured on server' }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await req.json();

    // ── SECURITY: Only extract 'contents' from client request ──
    // Ignore system_instruction, generationConfig, and all other fields
    // to prevent prompt injection or config override attacks.
    const clientContents = body.contents;

    if (!Array.isArray(clientContents) || clientContents.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Invalid request: contents must be a non-empty array' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // ── Build sanitized request with server-enforced config ──
    const requestBody = {
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: clientContents.slice(-MAX_CONVERSATION_TURNS),
      generationConfig: GENERATION_CONFIG,
    };

    // ── Try models in sequence ──
    for (let i = 0; i < MODELS.length; i++) {
      const response = await fetch(getApiUrl(MODELS[i]), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (response.status === 429 && i < MODELS.length - 1) {
        continue; // Rate limited by Gemini, try next model
      }

      if (!response.ok) {
        if (i < MODELS.length - 1) continue; // Try next model on other errors too

        return new Response(
          JSON.stringify({ error: `API error: ${response.status}` }), 
          { status: response.status, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const data = await response.json();
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    
    return new Response(
      JSON.stringify({ error: 'All models exhausted or failed' }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal Server Error' }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
