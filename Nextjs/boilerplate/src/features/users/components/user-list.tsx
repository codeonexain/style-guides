import React from 'react';

import type { User } from '../types';

interface UserListProps {
  users: User[];
}

export function UserList({ users }: UserListProps) {
  if (!users.length) {
    return <p className="text-gray-600">No users found.</p>;
  }

  return (
    <ul className="space-y-2">
      {users.map((user) => (
        <li key={user.id} className="rounded border border-gray-200 p-2">
          <p className="font-medium">{user.name}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
        </li>
      ))}
    </ul>
  );
}
