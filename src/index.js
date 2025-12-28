import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import KeycloakService from './services/KeycloakService';

const root = ReactDOM.createRoot(document.getElementById('root'));

// Temporary message while the redirect happens
root.render(
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h2>Checking Authentication...</h2>
  </div>
);

KeycloakService.initKeycloak(() => {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});