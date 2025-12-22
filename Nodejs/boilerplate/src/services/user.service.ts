import { hashPassword } from '../lib/hash';
import type { User } from '../models/user.model';
import { InMemoryUserRepository } from '../repositories/user.repository';

const userRepo = new InMemoryUserRepository();

interface CreateUserInput {
  email: string;
  password: string;
}

export async function createUser(input: CreateUserInput): Promise<User> {
  const hashed = await hashPassword(input.password);

  return userRepo.create({
    id: Date.now().toString(),
    email: input.email,
    passwordHash: hashed,
  });
}
