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

function getApiUrl(model) {
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
}

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  if (!API_KEY) {
    return new Response(
      JSON.stringify({ error: 'API key not configured on server' }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const requestBody = await req.json();

    // Try models in sequence just like the frontend did
    for (let i = 0; i < MODELS.length; i++) {
      const response = await fetch(getApiUrl(MODELS[i]), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (response.status === 429 && i < MODELS.length - 1) {
        continue; // Rate limited, try next model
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
        headers: { 'Content-Type': 'application/json' }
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
