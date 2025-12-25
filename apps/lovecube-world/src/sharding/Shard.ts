import { Config } from '../config';
import { World } from 'cannon-es';
import { Entity } from '../entities/Entity';
import { logger } from '../utils/logger';

export class Shard {
  private players: Set<string> = new Set();
  private entities: Map<string, Entity> = new Map();
  private physicsWorld: World;

  constructor(
    private id: string,
    private name: string,
    private region: string | undefined,
    private config: Config
  ) {
    // Initialize physics world
    this.physicsWorld = new World({
      gravity: [0, config.physics.gravity, 0],
    });
  }

  public getId(): string {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getRegion(): string | undefined {
    return this.region;
  }

  public addPlayer(playerId: string): void {
    this.players.add(playerId);
    logger.debug(`Player ${playerId} added to shard ${this.name}`);
  }

  public removePlayer(playerId: string): void {
    this.players.delete(playerId);
    logger.debug(`Player ${playerId} removed from shard ${this.name}`);
  }

  public hasPlayer(playerId: string): boolean {
    return this.players.has(playerId);
  }

  public canAddPlayer(): boolean {
    return this.players.size < this.config.world.maxPlayersPerShard;
  }

  public isEmpty(): boolean {
    return this.players.size === 0 && this.entities.size === 0;
  }

  public getPlayerCount(): number {
    return this.players.size;
  }

  public getEntityCount(): number {
    return this.entities.size;
  }

  public addEntity(entity: Entity): void {
    this.entities.set(entity.id, entity);
  }

  public removeEntity(entityId: string): void {
    this.entities.delete(entityId);
  }

  public getEntity(entityId: string): Entity | undefined {
    return this.entities.get(entityId);
  }

  public tick(): void {
    // Step physics simulation
    this.physicsWorld.step(this.config.physics.timestep);

    // Update entities
    for (const entity of this.entities.values()) {
      entity.update(this.config.physics.timestep);
    }
  }

  public getState(): any {
    return {
      id: this.id,
      name: this.name,
      region: this.region,
      playerCount: this.players.size,
      entityCount: this.entities.size,
      entities: Array.from(this.entities.values()).map(e => e.serialize()),
    };
  }
}
