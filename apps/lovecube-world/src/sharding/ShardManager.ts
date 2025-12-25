import { Config } from '../config';
import { Shard } from './Shard';
import { logger } from '../utils/logger';
import { v4 as uuidv4 } from 'uuid';

export class ShardManager {
  private shards: Map<string, Shard> = new Map();

  constructor(private config: Config) {
    // Create initial shard
    this.createShard('main');
  }

  private createShard(name: string, region?: string): Shard {
    const shardId = uuidv4();
    const shard = new Shard(shardId, name, region, this.config);
    this.shards.set(shardId, shard);
    logger.info(`Created shard: ${name} (${shardId})`);
    return shard;
  }

  public getShard(shardId: string): Shard | undefined {
    return this.shards.get(shardId);
  }

  public getShardForPlayer(playerId: string): Shard | undefined {
    // Find shard containing player
    for (const shard of this.shards.values()) {
      if (shard.hasPlayer(playerId)) {
        return shard;
      }
    }
    return undefined;
  }

  public assignPlayerToShard(playerId: string): Shard {
    // Find shard with capacity
    for (const shard of this.shards.values()) {
      if (shard.canAddPlayer()) {
        shard.addPlayer(playerId);
        return shard;
      }
    }

    // Create new shard if all are full
    const newShard = this.createShard(`shard-${this.shards.size}`);
    newShard.addPlayer(playerId);
    return newShard;
  }

  public removePlayerFromShard(playerId: string): void {
    const shard = this.getShardForPlayer(playerId);
    if (shard) {
      shard.removePlayer(playerId);

      // Remove empty shards (except main)
      if (shard.isEmpty() && shard.getName() !== 'main') {
        this.shards.delete(shard.getId());
        logger.info(`Removed empty shard: ${shard.getName()}`);
      }
    }
  }

  public tick(): void {
    // Update all shards
    for (const shard of this.shards.values()) {
      shard.tick();
    }
  }

  public getShardCount(): number {
    return this.shards.size;
  }

  public getTotalPlayerCount(): number {
    let total = 0;
    for (const shard of this.shards.values()) {
      total += shard.getPlayerCount();
    }
    return total;
  }

  public getShardInfo(): any[] {
    return Array.from(this.shards.values()).map(shard => ({
      id: shard.getId(),
      name: shard.getName(),
      playerCount: shard.getPlayerCount(),
      entityCount: shard.getEntityCount(),
    }));
  }
}
