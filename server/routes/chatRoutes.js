const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');

// Initialize Groq
// Ensure GROQ_API_KEY is in your .env file
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

router.post('/', async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ message: 'Message is required' });
    }

    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: "You are 'Kisan Sahayak', a helpful and knowledgeable agricultural assistant for Indian farmers. Answer questions about crops, fertilizers, government schemes (PM Awas Yojana), and land management. Keep answers concise, helpful, and easy to understand. Use simple language."
                },
                {
                    role: 'user',
                    content: message
                }
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.7,
            max_tokens: 1024,
            top_p: 1,
            stop: null,
            stream: false
        });

        const reply = chatCompletion.choices[0]?.message?.content || "I'm sorry, I couldn't understand that.";
        res.json({ reply });

    } catch (error) {
        console.error('Groq API Error:', error);
        res.status(500).json({ message: 'Failed to get response from AI', error: error.message });
    }
});

module.exports = router;
