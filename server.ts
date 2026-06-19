import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log('Gemini API initialized successfully.');
  } else {
    console.warn('GEMINI_API_KEY is not configured or has default placeholder value.');
  }
} catch (err) {
  console.error('Failed to initialize Gemini Client:', err);
}

// --------------------------------------------------------------------------
// API Routes
// --------------------------------------------------------------------------

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// AI Coach chat support
app.post('/api/chat', async (req, res) => {
  const { messages, flashcardsContext } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required.' });
  }

  // Fallback if API key is missing
  if (!ai) {
    return res.json({
      role: 'assistant',
      content: 'Hello! I am your **Deriv History AI Coach**. To activate my live answers using real AI, please configure your `GEMINI_API_KEY` in the **Settings > Secrets** panel in the AI Studio UI. \n\nIn the meantime, feel free to explore our beautiful **Interactive Timeline**, play the **Quiz Challenge**, or explore the **Deriv Museum Mode**!'
    });
  }

  try {
    // Structure a strong corporate system instruction
    const systemPrompt = `You are the ultimate "Deriv History AI Coach", a gamified, helpful chatbot assistant.
Your instructions:
1. Help employees learn & remember the history, milestones, leadership, culture, mission, and future vision of Deriv.
2. Rely strictly on the official history of Deriv provided below.
3. Keep answers concise, and structure them nicely using bold terms, paragraphs, or bullet points to make them fun and readable (Duolingo / Notion style).
4. If a user asks about something unrelated to Deriv history, products, offices, or leadership, politely decline and steer them back to learning about Deriv's legacy.
5. Highlight the Core Values: Integrity, Customer-First, Teamwork, and Competence.
6. Encourage users to complete the Flash Cards, play the quizzes, unlock level achievements (Level 1 to Level 5) and win badges!

Official Deriv History Content:
${JSON.stringify(flashcardsContext || [], null, 2)}
`;

    // Map messages to the structure expected by @google/genai
    // The model expects contents: string | Content[]
    // We can format it cleanly or pass a structured prompt. Let's send it in a structured contents format.
    const contents = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // Generate response using gemini-3.5-flash
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    const replyContent = response.text || "I apologize, I didn't catch that. Could you please rephrase?";
    return res.json({
      role: 'assistant',
      content: replyContent
    });

  } catch (error: any) {
    console.error('Error contacting Gemini API:', error);
    return res.status(500).json({
      error: 'Failed to generate response',
      details: error.message || 'Unknown error'
    });
  }
});

// --------------------------------------------------------------------------
// Vite or Static files handling
// --------------------------------------------------------------------------
async function initializeServer() {
  if (process.env.NODE_ENV !== 'production') {
    console.log('Running in DEVELOPMENT mode. Initializing Vite middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Running in PRODUCTION mode. Serving static assets...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error('Error starting server:', err);
});
