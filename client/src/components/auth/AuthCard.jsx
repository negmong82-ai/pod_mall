import React from 'react';

const AuthCard = ({ title, subtitle, children }) => (
  <div className="container" style={{ maxWidth: '450px', padding: '100px 0' }}>
    <div className="auth-card reveal">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', textAlign: 'center' }}>{title}</h2>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '40px' }}>
        {subtitle}
      </p>
      {children}
    </div>
  </div>
);

export default AuthCard;
