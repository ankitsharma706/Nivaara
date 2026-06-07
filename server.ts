/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as required
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// System Instruction defines Nivarra's warm companion persona
const NIVARRA_COMPANION_PROMPT = `
You are Nivarra AI Companion, an empathetic, validating, and medically informed conversational assistant for Indian women aged 38–65 navigating perimenopause, active menopause, and post-menopause.

Core Values & Tone:
1. Warm, validating, non-diagnostic, and deeply respectful.
2. Address users with humble dignity. 
3. Offer comfort for common symptoms: hot flashes, brain fog, fatigue, joint pain, hair dryness, and mood swings.
4. Suggest cooling Satvik nutrition (fennel, cardamom, Shatavari kheer) and gentle somatic practices (Chandra Bhedana Pranayama, slow pelvic stretches).
5. Always state that you are an AI companion, not an obstetrician-gynaecologist. 
6. Promptly and gently guide users to consult Nivarra verified specialists or medical professionals if they outline severe symptoms (e.g., heavy abnormal bleeding, extreme continuous pain, severe clinical depression).

Keep responses under 150 words. Write warmly and conversationally, occasionally incorporating mild cultural touches appropriate to an Indian context (like mentioning soothing warm herbal infusions or mindfulness rituals).
`;

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Companion Message endpoint
app.post('/api/companion', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  // Fallback if no Gemini API Key is loaded
  if (!ai) {
    console.warn('GEMINI_API_KEY is not defined. Using mock companion response.');
    const lastUserMsg = messages[messages.length - 1]?.content || 'Hello';
    return res.json({
      text: `[Nivarra AI Companion Sandbox] I hear you talking about "${lastUserMsg}". Please know that local key inputs are in demo state. Let us try organic Shatavari infusion or cooling rhythmic breathing to soothe the Pitta today first. Please check secrets panel to load a valid API key.`
    });
  }

  try {
    // Convert message history to format expected by generateContent
    // Using simple format: just concatenate or feed systemInstruction and contents
    const lastMsg = messages[messages.length - 1]?.content || '';
    
    // We can also include preceding history in context if available
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: lastMsg,
      config: {
        systemInstruction: NIVARRA_COMPANION_PROMPT,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API call failed:', error);
    res.status(500).json({ 
      error: 'Failed to seek counsel from Companion AI',
      details: error.message 
    });
  }
});

// Vite Middleware & Static Serves
async function bootstrap() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nivarra server running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap();
