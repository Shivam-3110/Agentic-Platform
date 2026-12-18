import 'dotenv/config';

import mongoose from 'mongoose';
import app from './app.js';
import connectDatabase from './config/database.js';


const port = Number(process.env.PORT) || 5000;

async function startServer() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required');
  }
  if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET, 'utf8') < 32) {
    throw new Error('JWT_SECRET must be configured with at least 32 random bytes');
  }

  await connectDatabase();

  const server = app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });

  let isShuttingDown = false;
  const shutdown = (signal) => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    console.log(`${signal} received; closing server`);

    server.close(async (error) => {
      try {
        await mongoose.disconnect();
      } catch (disconnectError) {
        console.error('Failed to disconnect from MongoDB:', disconnectError);
        process.exitCode = 1;
      }

      if (error) {
        console.error('Failed to close server:', error);
        process.exitCode = 1;
      }
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exitCode = 1;
});
