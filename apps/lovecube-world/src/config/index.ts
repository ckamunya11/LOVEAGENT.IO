import dotenv from 'dotenv';

dotenv.config();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '8080', 10),

  // Redis configuration
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD,
  },

  // Database configuration
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    name: process.env.DB_NAME || 'lovecube_world',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
  },

  // World configuration
  world: {
    tickRate: parseInt(process.env.TICK_RATE || '60', 10),
    maxPlayersPerShard: parseInt(process.env.MAX_PLAYERS_PER_SHARD || '100', 10),
    shardingStrategy: process.env.SHARDING_STRATEGY || 'geographic',
  },

  // Physics configuration
  physics: {
    gravity: -9.82,
    timestep: 1 / 60,
    maxSubSteps: 10,
  },

  // Performance
  performance: {
    maxEntitiesPerShard: parseInt(process.env.MAX_ENTITIES_PER_SHARD || '5000', 10),
    updateDistanceThreshold: parseFloat(process.env.UPDATE_DISTANCE_THRESHOLD || '100'),
  }
};

export type Config = typeof config;
