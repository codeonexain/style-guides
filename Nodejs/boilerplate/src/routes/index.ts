import type { Application } from 'express';

import { userRouter } from './user.routes';

export function registerRoutes(app: Application): void {
  app.use('/users', userRouter);
}
