import { createHash } from 'crypto';

export async function hashPassword(password: string): Promise<string> {
  // Placeholder hash; replace with bcrypt/argon2 in real projects.
  return createHash('sha256').update(password).digest('hex');
}
