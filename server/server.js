// server/server.js
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
app.use(cors()); // Allow frontend to talk to backend
app.use(express.json());

// Initialize OpenAI Client
// We use the BASE_URL from env to support providers like OpenRouter/Groq
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_BASE_URL, 
});

app.post('/summarize', async (req, res) => {
    try {
        const { note } = req.body;

        if (!note) {
            return res.status(400).json({ error: 'Note content is required' });
        }

        const response = await openai.chat.completions.create({
            // Providers often prefix model names (e.g., 'openai/gpt-oss-20b')
            // Check your provider's docs for the exact string.
            model: "openai/gpt-oss-20b", 
            messages: [
                {
                    role: "system",
                    content: "You are a helpful assistant. Summarize the following note into concise bullet points."
                },
                { role: "user", content: note }
            ],
            temperature: 0.7,
            max_tokens: 500,
        });

        const summary = response.choices[0].message.content;
        res.json({ summary });

    } catch (error) {
        // Log the full error server-side for debugging
        console.error("AI Error:", error);

        // Prefer provider status/code when available (e.g., 403 for quota issues)
        const status = error.status || error.code || 500;
        const message = (error && error.error && error.error.message) || error.message || "Failed to generate summary";

        // Return a helpful message to the client (do not include stack traces)
        res.status(status).json({ error: message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));