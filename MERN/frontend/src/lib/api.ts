import axios from 'axios';

export interface User {
  _id: string;
  name: string;
  email: string;
}

export async function getUsers(): Promise<User[]> {
  const res = await axios.get('/api/users');
  return res.data;
}

export async function createUser(data: Omit<User, '_id'>): Promise<User> {
  const res = await axios.post('/api/users', data);
  return res.data;
}
