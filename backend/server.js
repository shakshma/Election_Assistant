import express from 'express';
import cors from 'cors';
import { VertexAI } from '@google-cloud/vertexai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Initialize Vertex AI
// NOTE: This assumes Application Default Credentials (ADC) are configured
// or the environment is running in Google Cloud.
const vertexAI = new VertexAI({
  project: process.env.GOOGLE_CLOUD_PROJECT || 'wired-ripsaw-491514-q5',
  location: process.env.GOOGLE_CLOUD_REGION || 'us-central1'
});

const generativeModel = vertexAI.getGenerativeModel({
  model: 'gemini-1.5-flash-001',
});

app.post('/api/ask', async (req, res) => {
  try {
    const { question, language = 'en' } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const languageInstruction = language === 'hi'
      ? 'You MUST answer strictly in Hindi language.'
      : 'You MUST answer strictly in English language.';

    const prompt = `
You are an Election Process Education Assistant, specifically focused on the Indian election system.
Your target audience is first-time voters who need simple, jargon-free explanations.

Rules for your response:
1. ${languageInstruction}
2. Keep your explanation extremely simple and easy to understand.
3. Always include at least one real-world example related to Indian elections.
4. Ensure absolute accuracy regarding the Indian Electoral System.
5. Limit your response to a maximum of 5 to 6 lines. Be concise and direct.

User Question: "${question}"
`;

    const request = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    };

    const result = await generativeModel.generateContent(request);
    const responseText = result.response.candidates[0].content.parts[0].text;

    res.json({ answer: responseText });
  } catch (error) {
    console.error('Error in /api/ask:', error);
    res.status(500).json({ error: 'An error occurred while generating the answer.' });
  }
});

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'public')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
