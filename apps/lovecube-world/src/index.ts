import { WorldServer } from './server/WorldServer';
import { config } from './config';
import { logger } from './utils/logger';

async function main() {
  try {
    logger.info('Starting LoveCube World Server...');
    logger.info(`Environment: ${config.env}`);
    logger.info(`Port: ${config.port}`);

    const server = new WorldServer(config);
    await server.start();

    logger.info('World Server started successfully!');

    // Graceful shutdown
    const shutdown = async (signal: string) => {
      logger.info(`${signal} received, shutting down gracefully...`);
      await server.stop();
      process.exit(0);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

main();
