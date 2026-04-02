import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { ShoppingBag, User, PlusCircle, LayoutDashboard } from 'lucide-react';

const Header = () => (
  <header className="glass" style={{ position: 'sticky', top: 20, zIndex: 100, margin: '20px auto', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1100px' }}>
    <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-color)', letterSpacing: '-1px' }}>
      CUSTOM OUTFIT
    </Link>
    <nav style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
      <Link to="/products" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Shop</Link>
      <Link to="/custom" style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Design</Link>
      <div style={{ width: '1px', height: '20px', backgroundColor: '#ddd' }}></div>
      <ShoppingBag size={20} style={{ cursor: 'pointer' }} />
      <User size={20} style={{ cursor: 'pointer' }} />
    </nav>
  </header>
);

const Home = () => (
  <main className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
    <h1 style={{ fontSize: '4rem', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
      Design Your Own <br />
      <span style={{ color: 'var(--primary-color)' }}>Orange Mood</span> Vibe
    </h1>
    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px' }}>
      나만의 스타일을 완성하는 가장 쉬운 방법. <br />
      고급스러운 고딕 디자인과 커스텀 텍스트로 완성된 쇼핑몰을 만나보세요.
    </p>
    <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
      <button className="btn-primary" style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
        지금 디자인하기 🎨
      </button>
      <button style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '15px 40px', fontSize: '1.1rem' }}>
        상품 둘러보기
      </button>
    </div>
  </main>
);

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Placeholder Routes */}
        <Route path="/products" element={<div className="container" style={{paddingTop: '50px'}}><h2>Products (Coming Soon)</h2></div>} />
        <Route path="/custom" element={<div className="container" style={{paddingTop: '50px'}}><h2>Customizer (Coming Soon)</h2></div>} />
      </Routes>
    </div>
  );
}

export default App;
