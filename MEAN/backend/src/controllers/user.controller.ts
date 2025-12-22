import { Request, Response } from 'express';
import { UserService } from '../services/user.service.js';

const userService = new UserService();

export async function getUsers(req: Request, res: Response) {
  const users = await userService.getAll();
  res.json(users);
}

export async function createUser(req: Request, res: Response) {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  const user = await userService.create({ name, email });
  res.status(201).json(user);
}
