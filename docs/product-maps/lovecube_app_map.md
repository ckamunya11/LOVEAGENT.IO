# LoveCube Application Map

## Application Ecosystem

### 1. lovecube-agent
**Purpose**: Main AI agent orchestration service

**Features:**
- Task coordination across services
- Natural language processing
- Intent recognition
- Multi-agent collaboration
- Context management

**Tech Stack:**
- Node.js + TypeScript
- OpenAI/Claude API
- Redis for state
- PostgreSQL for persistence

**API:**
- `/agent/chat` - Conversational interface
- `/agent/task` - Task execution
- `/agent/status` - Agent status

---

### 2. lovecube-vr
**Purpose**: VR client for immersive experiences

**Features:**
- VR world rendering
- Avatar system
- Hand/controller tracking
- Voice chat
- Spatial audio

**Tech Stack:**
- Unity or Unreal Engine
- VR SDKs (Oculus, SteamVR)
- WebRTC for voice
- Custom networking protocol

**Platforms:**
- Meta Quest
- PCVR (SteamVR)
- PlayStation VR

---

### 3. lovecube-world
**Purpose**: World server and sharding engine

**Features:**
- World state management
- Dynamic sharding
- Physics simulation
- Entity management
- Event system

**Tech Stack:**
- Node.js + TypeScript
- Cannon.js/Ammo.js
- Redis for shared state
- PostgreSQL + S3

**API:**
- WebSocket for real-time updates
- REST for world management
- gRPC for inter-shard communication

---

### 4. lovecube-npc
**Purpose**: AI-powered NPCs with memory and voice

**Features:**
- AI conversation
- Memory system
- Personality engine
- Voice synthesis
- Behavior trees

**Tech Stack:**
- Node.js + TypeScript
- LLM integration (GPT-4/Claude)
- Vector DB (Pinecone/Weaviate)
- TTS (ElevenLabs/Azure)

**API:**
- `/npc/create` - Create NPC
- `/npc/interact` - Interaction endpoint
- `/npc/memory` - Memory management

---

### 5. lovecube-market
**Purpose**: Marketplace for worlds and assets

**Features:**
- Asset browsing
- Purchase/licensing
- Creator payments
- Reviews and ratings
- Asset preview

**Tech Stack:**
- Next.js
- Stripe integration
- PostgreSQL
- S3 for assets

**User Types:**
- Creators (sellers)
- Consumers (buyers)
- Administrators

---

### 6. lovecube-console
**Purpose**: Admin and god-mode console

**Features:**
- Service monitoring
- User management
- World management
- Analytics dashboard
- System controls

**Tech Stack:**
- Next.js + React
- Real-time metrics
- Chart.js/D3
- WebSocket updates

**Access Levels:**
- Super Admin
- Admin
- Moderator
- Support

---

### 7. lovecube-hub
**Purpose**: Central user hub

**Features:**
- User authentication
- Profile management
- Social features
- Friends system
- Notifications

**Tech Stack:**
- Next.js
- OAuth 2.0
- PostgreSQL
- Redis

**API:**
- `/auth/*` - Authentication
- `/user/*` - User management
- `/social/*` - Social features

---

### 8. lovecube-studio
**Purpose**: Development studio for creators

**Features:**
- World designer
- Asset creator
- Scripting IDE
- Testing environment
- Publishing tools

**Tech Stack:**
- Electron or Web
- Monaco Editor
- Three.js for 3D preview
- Custom build pipeline

**Outputs:**
- World packages
- Asset bundles
- NPC definitions

---

### 9. lovecube-security-suite
**Purpose**: Security analysis and monitoring

**Features:**
- Vulnerability scanning
- Code analysis
- Penetration testing automation
- Security reporting
- Compliance checking

**Tech Stack:**
- Node.js + Python
- Security tools integration
- PostgreSQL
- Report generation

**Integrations:**
- GitHub
- GitLab
- CI/CD pipelines

---

### 10. lovecube-recruiter
**Purpose**: Recruitment automation

**Features:**
- Resume parsing
- Candidate matching
- Interview scheduling
- Assessment automation
- Reporting

**Tech Stack:**
- Node.js + TypeScript
- NLP for resume parsing
- PostgreSQL
- Email integration

---

### 11. lovecube-journal
**Purpose**: Development journal and logging

**Features:**
- Activity logging
- Code change tracking
- Time tracking
- Insights and analytics
- Export functionality

**Tech Stack:**
- Next.js
- PostgreSQL
- Git integration
- Chart visualization

---

### 12. lovecube-coder
**Purpose**: Code generation and analysis

**Features:**
- Code generation
- Code review
- Bug detection
- Refactoring suggestions
- Documentation generation

**Tech Stack:**
- Node.js + TypeScript
- LLM integration
- AST parsing
- Git integration

**API:**
- `/code/generate` - Generate code
- `/code/review` - Review code
- `/code/refactor` - Refactor suggestions

---

### 13. lovecube-eval
**Purpose**: Performance evaluation and metrics

**Features:**
- Benchmark execution
- Performance metrics
- Comparative analysis
- Report generation
- Trend analysis

**Tech Stack:**
- Node.js + Python
- Time-series database
- Chart generation
- PostgreSQL

---

## Integration Map

```
lovecube-hub (Auth) ─┬─> lovecube-agent
                     ├─> lovecube-vr
                     ├─> lovecube-market
                     ├─> lovecube-studio
                     └─> lovecube-console

lovecube-world ─┬─> lovecube-npc
                └─> lovecube-vr

lovecube-agent ─┬─> lovecube-coder
                ├─> lovecube-eval
                ├─> lovecube-journal
                └─> lovecube-recruiter

lovecube-console ─┬─> All Services (Monitoring)
                  └─> All Services (Management)
```

## Data Flow

1. **User Login** → lovecube-hub → Auth token
2. **World Access** → lovecube-vr → lovecube-world → NPC interaction → lovecube-npc
3. **Development** → lovecube-studio → Asset creation → lovecube-market
4. **Code Tasks** → lovecube-agent → lovecube-coder → Results
5. **Monitoring** → lovecube-console → All services
