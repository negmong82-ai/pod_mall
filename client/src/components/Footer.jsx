import React from 'react';

const Footer = () => (
  <footer className="container" style={{ padding: '80px 0', borderTop: '1px solid var(--border-color)', marginTop: '100px', display: 'flex', justifyContent: 'space-between' }}>
    <div>
      <div className="logo" style={{ marginBottom: '20px' }}>CUSTOM <span>OUTFIT</span></div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>© 2026 CUSTOM OUTFIT. All rights reserved.</p>
    </div>
    <div style={{ display: 'flex', gap: '80px' }}>
      <div>
        <h4 style={{ marginBottom: '20px', fontSize: '0.8rem' }}>쇼핑몰</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <span>신상품</span>
          <span>베스트셀러</span>
          <span>커스텀 주문</span>
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: '20px', fontSize: '0.8rem' }}>고객지원</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <span>FAQ</span>
          <span>배송 안내</span>
          <span>문의하기</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
