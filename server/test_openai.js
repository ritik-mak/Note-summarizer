require('dotenv').config();
const OpenAI = require('openai');

(async () => {
  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: process.env.OPENAI_BASE_URL });

    const response = await openai.chat.completions.create({
      model: 'openai/gpt-oss-20b',
      messages: [
        { role: 'system', content: 'You are helpful.' },
        { role: 'user', content: 'Summarize this note: Testing.' },
      ],
      temperature: 0.7,
      max_tokens: 50,
    });

    console.log('Response:', response);
  } catch (err) {
    console.error('Test AI Error:', err);
  }
})();
