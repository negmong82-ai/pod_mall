import React from 'react';

const Layout = ({ children }) => (
  <main className="layout-wrapper" style={{ minHeight: 'calc(100vh - 200px)' }}>
    {children}
  </main>
);

export default Layout;
