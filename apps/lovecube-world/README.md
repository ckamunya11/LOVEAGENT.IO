# LoveCube World Server

World server with dynamic sharding for the LOVEAGENT.IO ecosystem.

## Features

- Real-time world simulation
- Dynamic sharding for horizontal scaling
- Physics engine integration (Cannon.js)
- Entity Component System (ECS)
- WebSocket-based networking
- Redis for distributed state
- PostgreSQL for persistence

## Architecture

### Sharding Strategy

The world automatically shards based on player load:
- Each shard supports up to 100 concurrent players (configurable)
- New shards are created dynamically as needed
- Empty shards are automatically cleaned up
- Cross-shard communication via Redis pub/sub

### Entity System

Entities use a component-based architecture:

```typescript
const entity = new Entity('npc');
entity.addComponent('Transform', { position, rotation });
entity.addComponent('AI', { personality: 'friendly' });
entity.addComponent('Physics', { mass: 1.0 });
```

## Setup

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Run in development
npm run dev

# Build for production
npm run build
npm start
```

## Configuration

Environment variables:

```env
# Server
PORT=8080
NODE_ENV=development

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lovecube_world
DB_USER=postgres
DB_PASSWORD=postgres

# World
TICK_RATE=60
MAX_PLAYERS_PER_SHARD=100
SHARDING_STRATEGY=geographic
```

## API

### HTTP Endpoints

#### GET /health
Health check endpoint

Response:
```json
{
  "status": "healthy",
  "shards": 3,
  "players": 142,
  "uptime": 3600
}
```

#### GET /shards
Get shard information

Response:
```json
{
  "shards": [
    {
      "id": "uuid",
      "name": "main",
      "playerCount": 50,
      "entityCount": 1500
    }
  ]
}
```

### WebSocket Protocol

#### Client → Server

**Join World:**
```json
{
  "type": "playerJoin",
  "data": {
    "playerId": "player_123"
  }
}
```

**Player Movement:**
```json
{
  "type": "playerMove",
  "data": {
    "position": { "x": 10, "y": 0, "z": 5 },
    "rotation": { "x": 0, "y": 0, "z": 0, "w": 1 }
  }
}
```

#### Server → Client

**World State:**
```json
{
  "type": "worldState",
  "data": {
    "entities": [
      {
        "id": "entity_001",
        "type": "npc",
        "position": { "x": 0, "y": 0, "z": 0 },
        "components": [...]
      }
    ]
  }
}
```

**Update:**
```json
{
  "type": "update",
  "data": {
    "tick": 12345,
    "entities": [...]
  }
}
```

## Performance

- Target tick rate: 60 Hz
- Physics simulation: 60 FPS
- Network update rate: 20-60 Hz (adaptive)
- Max entities per shard: 5000

## Development

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

### Debug Mode

```bash
LOG_LEVEL=DEBUG npm run dev
```

## Integration

Integrates with:
- **lovecube-vr**: VR client connection
- **lovecube-npc**: NPC AI and behavior
- **lovecube-console**: Admin management

## License

See LICENSE file in root directory.
