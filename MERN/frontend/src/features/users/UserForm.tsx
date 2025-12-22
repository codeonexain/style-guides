import React, { useState } from 'react';
import { createUser } from '../../lib/api';

function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createUser({ name, email });
      setMessage('User created!');
      setName('');
      setEmail('');
    } catch (err) {
      setMessage('Error creating user');
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
      <h2>Create User</h2>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
        required
        style={{ marginRight: 8 }}
      />
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        required
        style={{ marginRight: 8 }}
      />
      <button type="submit">Add</button>
      {message && <div style={{ marginTop: 8 }}>{message}</div>}
    </form>
  );
}

export default UserForm;
