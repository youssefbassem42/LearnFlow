import express from 'express';
import cors from 'cors';
import { tenantResolver } from '../shared/middlewares/tenant-resolver';
import { errorHandler } from '../shared/middlewares/error-handler';
import { setupRoutes } from './routes';

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Resolve tenant from hostname (e.g. acme.lvh.me)
app.use(tenantResolver);

// Register API Routes
setupRoutes(app);

// Global Error Handler
app.use(errorHandler);

export { app };
