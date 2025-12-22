import express, { type Application } from 'express';

import { registerRoutes } from '../routes';
import { errorMiddleware } from '../middleware/error.middleware';

export function createApp(): Application {
  const app = express();

  app.use(express.json());

  registerRoutes(app);

  app.use(errorMiddleware);

  return app;
}
