import type { Request, Response, NextFunction } from 'express';

import { createUser } from '../services/user.service';

export async function createUserHandler(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { email, password } = req.body as { email?: string; password?: string };

    if (!email || !password) {
      res.status(400).json({ message: 'email and password are required' });
      return;
    }

    const user = await createUser({ email, password });

    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}
