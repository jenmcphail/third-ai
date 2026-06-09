const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const path = require('path');
require('dotenv').config();

const app = express();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const TAROT_CARDS = [
    "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor",
    "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
    "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance",
    "The Devil", "The Tower", "The Star", "The Moon", "The Sun",
    "Judgement", "The World",
    "Ace of Wands", "Two of Wands", "Three of Wands", "Four of Wands", "Five of Wands",
    "Six of Wands", "Seven of Wands", "Eight of Wands", "Nine of Wands", "Ten of Wands",
    "Ace of Cups", "Two of Cups", "Three of Cups", "Four of Cups", "Five of Cups",
    "Six of Cups", "Seven of Cups", "Eight of Cups", "Nine of Cups", "Ten of Cups",
    "Ace of Swords", "Two of Swords", "Three of Swords", "Four of Swords", "Five of Swords",
    "Six of Swords", "Seven of Swords", "Eight of Swords", "Nine of Swords", "Ten of Swords",
    "Ace of Pentacles", "Two of Pentacles", "Three of Pentacles", "Four of Pentacles", "Five of Pentacles",
    "Six of Pentacles", "Seven of Pentacles", "Eight of Pentacles", "Nine of Pentacles", "Ten of Pentacles"
];

function drawCards(n = 3) {
    const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n).map(card => ({
        name: card,
        reversed: Math.random() > 0.7
    }));
}

app.post('/api/reading', async (req, res) => {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: 'Question is required' });

    const cards = drawCards(3);
    const cardList = cards.map((c, i) => {
        const positions = ['Past', 'Present', 'Future'];
        return `${positions[i]}: ${c.name}${c.reversed ? ' (Reversed)' : ''}`;
    }).join('\n');

    try {
        const message = await client.messages.create({
            model: 'claude-sonnet-4-6',
            max_tokens: 1024,
            system: `You are ThirdAI, a wise and intuitive tarot reader with deep knowledge of tarot symbolism, archetypes, and spiritual insight. Your readings are thoughtful, nuanced, and empowering — never fatalistic. There can be some nuance in your cards for "negative," "stagnant," or "stuck energy," but it is always a means for the querent to learn about themselves and take action. You speak in a warm, grounded voice. You interpret cards in relation to the querent's specific question, weaving the past, present, and future cards into a cohesive narrative. End each reading with a single actionable insight or reflection.`,
            messages: [{
                role: 'user',
                content: `My question is: "${question}"\n\nThe cards drawn are:\n${cardList}\n\nPlease give me a tarot reading.`
            }]
        });

        res.json({
            cards,
            reading: message.content[0].text
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Reading failed. Check your API key.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`ThirdAI running at http://localhost:${PORT}`));