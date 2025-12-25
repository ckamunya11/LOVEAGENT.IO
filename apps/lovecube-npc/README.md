# LoveCube NPC Service

AI-powered NPCs with memory, personality, and voice capabilities.

## Features

- Language model integration (GPT-4, Claude)
- Memory system with vector embeddings
- Personality engine
- Voice synthesis (ElevenLabs, Azure TTS)
- Behavior trees
- Emotion system

## API

### POST /npc/create
Create a new NPC

### POST /npc/interact
Interact with an NPC

### GET /npc/:id
Get NPC information

## Setup

```bash
npm install
cp .env.example .env
# Configure API keys
npm run dev
```
