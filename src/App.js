import React from 'react';
import KeycloakService from './services/KeycloakService';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Secure Dashboard</h1>
      <p>Welcome, <strong>{KeycloakService.getUsername()}</strong>!</p>
      <hr />
      <button
        onClick={() => KeycloakService.doLogout()}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Logout
      </button>
    </div>
  );
}

export default App;
