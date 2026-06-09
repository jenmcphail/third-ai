# ✦ ThirdAI

AI-powered tarot readings using the Claude API.

Ask a question, draw three cards, and receive an interpreted reading across past, present, and future positions — powered by Claude (claude-sonnet-4).

![ThirdAI screenshot](public/third-ai-app.png)

## Stack

- **Backend:** Node.js + Express
- **AI:** Anthropic Claude API (`claude-sonnet-4`)
- **Frontend:** Vanilla HTML/CSS/JS (no framework)

## Setup

```bash
git clone https://github.com/YOUR_USERNAME/third-ai.git
cd third-ai
npm install
```

Create a `.env` file:
```ANTHROPIC_API_KEY=your_key_here```

Run it:

```bash
npm start
```

Visit `http://localhost:3000`

## How it works

1. User enters a question
2. Server randomly draws 3 tarot cards (from a full 78-card deck), assigning past/present/future positions
3. Cards and question are sent to Claude with a tarot reader system prompt
4. Claude returns a cohesive narrative reading
5. UI renders the cards and reading with smooth animations

## API

`POST /api/reading`

```json
{ "question": "What should I focus on this month?" }
```

Returns:

```json
{
  "cards": [
    { "name": "The High Priestess", "reversed": false },
    { "name": "Five of Wands", "reversed": true },
    { "name": "The Star", "reversed": false }
  ],
  "reading": "..."
}
```