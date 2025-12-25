import express, { Express } from 'express';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer, Server as HTTPServer } from 'http';
import { Config } from '../config';
import { ShardManager } from '../sharding/ShardManager';
import { NetworkManager } from '../network/NetworkManager';
import { logger } from '../utils/logger';

export class WorldServer {
  private app: Express;
  private httpServer: HTTPServer;
  private wss: WebSocketServer;
  private shardManager: ShardManager;
  private networkManager: NetworkManager;
  private tickInterval?: NodeJS.Timeout;

  constructor(private config: Config) {
    this.app = express();
    this.httpServer = createServer(this.app);
    this.wss = new WebSocketServer({ server: this.httpServer });
    this.shardManager = new ShardManager(config);
    this.networkManager = new NetworkManager(this.wss, this.shardManager);

    this.setupMiddleware();
    this.setupRoutes();
    this.setupWebSocket();
  }

  private setupMiddleware() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    // CORS
    this.app.use((req, res, next) => {
      res.header('Access-Control-Allow-Origin', '*');
      res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
      next();
    });
  }

  private setupRoutes() {
    // Health check
    this.app.get('/health', (req, res) => {
      res.json({
        status: 'healthy',
        shards: this.shardManager.getShardCount(),
        players: this.shardManager.getTotalPlayerCount(),
        uptime: process.uptime(),
      });
    });

    // Shard info
    this.app.get('/shards', (req, res) => {
      res.json({
        shards: this.shardManager.getShardInfo(),
      });
    });

    // World info
    this.app.get('/world/:worldId', (req, res) => {
      const { worldId } = req.params;
      // TODO: Implement world info retrieval
      res.json({ worldId, status: 'active' });
    });
  }

  private setupWebSocket() {
    this.wss.on('connection', (ws: WebSocket, req) => {
      logger.info(`New WebSocket connection from ${req.socket.remoteAddress}`);
      this.networkManager.handleConnection(ws);
    });
  }

  private startGameLoop() {
    const tickRate = this.config.world.tickRate;
    const tickInterval = 1000 / tickRate;

    logger.info(`Starting game loop at ${tickRate} ticks per second`);

    this.tickInterval = setInterval(() => {
      this.tick();
    }, tickInterval);
  }

  private tick() {
    const startTime = Date.now();

    // Update all shards
    this.shardManager.tick();

    // Broadcast updates to clients
    this.networkManager.broadcastUpdates();

    const tickTime = Date.now() - startTime;
    if (tickTime > (1000 / this.config.world.tickRate)) {
      logger.warn(`Tick took ${tickTime}ms, exceeding target tick rate`);
    }
  }

  async start(): Promise<void> {
    return new Promise((resolve) => {
      this.httpServer.listen(this.config.port, () => {
        logger.info(`World Server listening on port ${this.config.port}`);
        this.startGameLoop();
        resolve();
      });
    });
  }

  async stop(): Promise<void> {
    if (this.tickInterval) {
      clearInterval(this.tickInterval);
    }

    // Close all WebSocket connections
    this.wss.clients.forEach((client) => {
      client.close();
    });

    // Close HTTP server
    return new Promise((resolve) => {
      this.httpServer.close(() => {
        logger.info('World Server stopped');
        resolve();
      });
    });
  }
}
