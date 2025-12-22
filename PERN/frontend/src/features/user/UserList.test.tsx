import { render, screen, waitFor } from '@testing-library/react';
import UserList from './UserList';
import * as api from './userApi';
import React from 'react';

jest.mock('./userApi');

const mockUsers = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

(api.getUsers as jest.Mock).mockResolvedValue(mockUsers);

describe('UserList', () => {
  it('renders users from API', async () => {
    render(<UserList />);
    await waitFor(() => {
      expect(screen.getByText('Alice (alice@example.com)')).toBeInTheDocument();
      expect(screen.getByText('Bob (bob@example.com)')).toBeInTheDocument();
    });
  });
});
