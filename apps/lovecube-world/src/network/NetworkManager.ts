import { WebSocketServer, WebSocket } from 'ws';
import { ShardManager } from '../sharding/ShardManager';
import { logger } from '../utils/logger';

interface ClientConnection {
  ws: WebSocket;
  playerId?: string;
  shardId?: string;
  lastPing: number;
}

export class NetworkManager {
  private clients: Map<WebSocket, ClientConnection> = new Map();

  constructor(
    private wss: WebSocketServer,
    private shardManager: ShardManager
  ) {}

  public handleConnection(ws: WebSocket): void {
    const client: ClientConnection = {
      ws,
      lastPing: Date.now(),
    };

    this.clients.set(ws, client);

    ws.on('message', (data: Buffer) => {
      this.handleMessage(client, data);
    });

    ws.on('close', () => {
      this.handleDisconnect(client);
    });

    ws.on('error', (error) => {
      logger.error('WebSocket error:', error);
    });

    // Send welcome message
    this.send(ws, {
      type: 'welcome',
      data: { message: 'Connected to LoveCube World' },
    });
  }

  private handleMessage(client: ClientConnection, data: Buffer): void {
    try {
      const message = JSON.parse(data.toString());

      switch (message.type) {
        case 'playerJoin':
          this.handlePlayerJoin(client, message.data);
          break;

        case 'playerMove':
          this.handlePlayerMove(client, message.data);
          break;

        case 'playerAction':
          this.handlePlayerAction(client, message.data);
          break;

        case 'ping':
          client.lastPing = Date.now();
          this.send(client.ws, { type: 'pong', data: { timestamp: Date.now() } });
          break;

        default:
          logger.warn(`Unknown message type: ${message.type}`);
      }
    } catch (error) {
      logger.error('Error handling message:', error);
    }
  }

  private handlePlayerJoin(client: ClientConnection, data: any): void {
    const playerId = data.playerId;
    client.playerId = playerId;

    // Assign to shard
    const shard = this.shardManager.assignPlayerToShard(playerId);
    client.shardId = shard.getId();

    logger.info(`Player ${playerId} joined shard ${shard.getName()}`);

    // Send shard info
    this.send(client.ws, {
      type: 'shardAssigned',
      data: {
        shardId: shard.getId(),
        shardName: shard.getName(),
      },
    });

    // Send initial world state
    this.send(client.ws, {
      type: 'worldState',
      data: shard.getState(),
    });
  }

  private handlePlayerMove(client: ClientConnection, data: any): void {
    if (!client.playerId || !client.shardId) {
      return;
    }

    // Update player position in shard
    // TODO: Implement player entity update
    logger.debug(`Player ${client.playerId} moved to ${JSON.stringify(data.position)}`);
  }

  private handlePlayerAction(client: ClientConnection, data: any): void {
    if (!client.playerId || !client.shardId) {
      return;
    }

    logger.debug(`Player ${client.playerId} action: ${data.action}`);
    // TODO: Process player action
  }

  private handleDisconnect(client: ClientConnection): void {
    if (client.playerId) {
      this.shardManager.removePlayerFromShard(client.playerId);
      logger.info(`Player ${client.playerId} disconnected`);
    }

    this.clients.delete(client.ws);
  }

  public broadcastUpdates(): void {
    // Send updates to all connected clients
    for (const client of this.clients.values()) {
      if (client.shardId) {
        const shard = this.shardManager.getShard(client.shardId);
        if (shard) {
          this.send(client.ws, {
            type: 'update',
            data: shard.getState(),
          });
        }
      }
    }
  }

  private send(ws: WebSocket, message: any): void {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  }
}
