import type { User } from '../models/user.model';

interface CreateUserInput {
  id: string;
  email: string;
  passwordHash: string;
}

export interface UserRepository {
  create(input: CreateUserInput): Promise<User>;
}

export class InMemoryUserRepository implements UserRepository {
  private readonly store = new Map<string, User>();

  async create(input: CreateUserInput): Promise<User> {
    const user: User = { ...input };
    this.store.set(user.id, user);
    return user;
  }
}
