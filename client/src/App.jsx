import React from 'react';
import { Routes, Route } from 'react-router-dom';

// 컴포넌트 임포트
import Navbar from './components/Navbar';
import Layout from './components/Layout';
import Footer from './components/Footer';

// 페이지 임포트
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';

function App() {
  return (
    <div className="App">
      {/* Header (Navbar) */}
      <Navbar />
      
      {/* Layout Wrapper (Content Area) */}
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<div className="container" style={{padding: '100px 0'}}><h2>상품 목록 페이지 (준비 중)</h2></div>} />
          <Route path="/custom" element={<div className="container" style={{padding: '100px 0'}}><h2>커스터마이징 툴 (준비 중)</h2></div>} />
        </Routes>
      </Layout>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
