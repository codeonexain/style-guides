import React from 'react';
import UserList from './features/users/UserList';
import UserForm from './features/users/UserForm';

function App() {
  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>MERN Boilerplate</h1>
      <UserForm />
      <UserList />
    </div>
  );
}

export default App;
