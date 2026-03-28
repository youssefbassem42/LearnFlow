import { app } from './app';
import { config } from './config';

const startServer = async () => {
  try {
    // Add DB connections here (Postgres, Mongo, Redis)
    
    app.listen(config.port, () => {
      console.log(`🚀 API Server running on port ${config.port} in ${config.env} mode`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();
