# AI NPC Ecosystem

## Overview

The AI NPC Ecosystem brings virtual characters to life with memory, personality, voice, and intelligent behavior. NPCs can interact naturally with players, remember past interactions, and evolve over time.

## Architecture

### 1. NPC Service (lovecube-npc)

Core service managing all NPC instances:

```
lovecube-npc
├── AI Engine
│   ├── Language Model Integration
│   ├── Personality System
│   ├── Decision Making
│   └── Behavior Trees
├── Memory System
│   ├── Short-term Memory
│   ├── Long-term Memory
│   └── Episodic Memory
├── Voice System
│   ├── Text-to-Speech
│   ├── Voice Cloning
│   └── Emotion Synthesis
└── Animation Controller
    ├── Gesture Mapping
    ├── Lip Sync
    └── Expression System
```

## Components

### 2. Personality System

Each NPC has a unique personality:

```typescript
interface NPCPersonality {
  traits: {
    openness: number;        // 0-100
    conscientiousness: number;
    extraversion: number;
    agreeableness: number;
    neuroticism: number;
  };
  values: string[];          // e.g., ["honesty", "adventure"]
  interests: string[];       // e.g., ["technology", "art"]
  background: string;        // Character backstory
  goals: Goal[];            // Current objectives
}
```

### 3. Memory System

Multi-tiered memory architecture:

**Short-term Memory:**
- Current conversation context
- Recent observations (last 5 minutes)
- Working memory for task execution

**Long-term Memory:**
- Important past interactions
- Learned player preferences
- Significant events
- Relationships with other NPCs/players

**Episodic Memory:**
- Timestamped event sequences
- Emotional context
- Participant information

```typescript
interface Memory {
  id: string;
  type: 'shortTerm' | 'longTerm' | 'episodic';
  content: string;
  embedding: number[];      // Vector embedding for similarity search
  importance: number;       // 0-1 score
  timestamp: Date;
  emotionalValence: number; // -1 to 1
  participants: string[];
  relatedMemories: string[];
}
```

### 4. Decision Making Engine

NPCs make decisions based on:

1. **Current Context**: Environment, nearby entities
2. **Memory**: Past experiences, relationships
3. **Personality**: Trait-based preferences
4. **Goals**: Short and long-term objectives
5. **Emotions**: Current emotional state

**Decision Process:**
```
Input (Observation)
  ↓
Context Analysis
  ↓
Memory Retrieval (Vector Search)
  ↓
Option Generation (LLM)
  ↓
Personality Filter
  ↓
Goal Alignment Check
  ↓
Decision (Action)
```

### 5. Voice System

Natural voice synthesis:

**Components:**
- **TTS Engine**: ElevenLabs, Azure TTS, or custom
- **Voice Profiles**: Unique voice per NPC
- **Emotion Modulation**: Adjust tone based on emotional state
- **Real-time Streaming**: Low-latency audio delivery

```typescript
interface VoiceConfig {
  voiceId: string;
  speed: number;           // 0.5-2.0
  pitch: number;           // -1.0 to 1.0
  emotion: {
    happiness: number;
    sadness: number;
    anger: number;
    fear: number;
  };
}
```

### 6. Conversation System

Natural dialogue management:

**Flow:**
1. **Speech-to-Text**: Player voice input
2. **Intent Recognition**: Understand player intent
3. **Context Gathering**: Retrieve relevant memories
4. **Response Generation**: LLM-based response with personality
5. **Text-to-Speech**: Convert to NPC voice
6. **Memory Storage**: Store conversation

**Features:**
- Multi-turn conversations
- Topic tracking
- Interruption handling
- Non-verbal communication (gestures, expressions)

## AI Model Integration

### Language Models

**Options:**
- OpenAI GPT-4/GPT-4 Turbo
- Anthropic Claude
- Open-source: Llama 3, Mistral
- Custom fine-tuned models

**Optimization:**
- Prompt engineering for personality consistency
- Few-shot learning with character examples
- Response caching for common queries
- Token usage optimization

### Vector Database

For memory retrieval:
- **Storage**: Pinecone, Weaviate, or Qdrant
- **Embedding**: OpenAI embeddings or local models
- **Retrieval**: Similarity search with metadata filters

## Behavior Trees

Complex behaviors using hierarchical tree structure:

```
Root
├── Selector (Priority)
│   ├── Sequence (Emergency)
│   │   ├── Detect Danger
│   │   └── Flee
│   ├── Sequence (Social)
│   │   ├── Detect Player
│   │   ├── Check Relationship
│   │   └── Initiate Conversation
│   └── Sequence (Idle)
│       ├── Wander
│       └── Idle Animation
```

## Emotion System

Dynamic emotional states:

```typescript
interface EmotionalState {
  current: {
    happiness: number;
    sadness: number;
    anger: number;
    fear: number;
    surprise: number;
    disgust: number;
  };
  mood: number;           // -1 to 1 (negative to positive)
  arousal: number;        // 0 to 1 (calm to excited)
}
```

**Emotion Dynamics:**
- Event-triggered changes
- Personality-based baselines
- Gradual decay over time
- Social contagion (emotions from others)

## Performance Optimization

### Resource Management
- **AI Budgeting**: Limit concurrent LLM calls
- **Lazy Loading**: Activate NPCs based on player proximity
- **Memory Pruning**: Archive old, unimportant memories
- **Batching**: Group similar requests

### Caching
- Response caching for common interactions
- Pre-generated dialogue for simple scenarios
- Cached embeddings for frequent queries

## Integration with World

NPCs interact with the world:
- Navigate using pathfinding (A*, NavMesh)
- Interact with objects and environment
- Participate in world events
- Coordinate with other NPCs

## Analytics & Learning

Track NPC effectiveness:
- Player engagement metrics
- Conversation quality scores
- Memory utilization
- Performance bottlenecks

**Continuous Improvement:**
- A/B testing different personality configurations
- Player feedback integration
- Automated quality assessment
- Model fine-tuning based on interactions

## Privacy & Safety

- Content moderation filters
- Personally identifiable information (PII) filtering
- Conversation logging with privacy controls
- Inappropriate content detection

## Future Enhancements

- **Multi-modal Understanding**: Vision, gesture recognition
- **Relationship Networks**: Complex NPC-NPC relationships
- **Learning & Evolution**: NPCs that improve over time
- **Collective Memory**: Shared knowledge among NPCs
- **Emergent Narratives**: Dynamic story generation
