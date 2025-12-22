import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';

import { createApp } from '../src/app/app';

let app: ReturnType<typeof createApp>;

beforeAll(() => {
  app = createApp();
});

afterAll(() => {
  // no-op for now
});

describe('POST /users', () => {
  it('creates a user', async () => {
    const res = await request(app)
      .post('/users')
      .send({ email: 'user@example.com', password: 'secret' });

    expect(res.status).toBe(201);
    expect(res.body.email).toBe('user@example.com');
  });
});
