import { Router } from 'express';

import { createUserHandler } from '../controllers/user.controller';

export const userRouter = Router();

userRouter.post('/', createUserHandler);
