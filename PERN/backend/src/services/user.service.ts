import { prisma } from '../config/prisma.js';
import { User, Prisma } from '@prisma/client';

export class UserService {
  async getAll(): Promise<User[]> {
    return prisma.user.findMany();
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({ data });
  }
}
