import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Heart, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // 로그인 상태 체크 (페이지 이동 시마다 갱신)
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser(null);
    }
  }, [location]); // 라우트 이동 시마다 확인

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.success("안전하게 로그아웃 되었습니다.");
    navigate('/login');
  };

  return (
    <nav className="header container">
      {/* 1. 로고를 왼쪽으로 이동 */}
      <Link to="/" className="logo">CUSTOM <span>OUTFIT</span></Link>
      
      <div className="nav-links" style={{ gap: '25px', alignItems: 'center' }}>
        <Search size={20} style={{ cursor: 'pointer' }} />
        <Heart size={20} style={{ cursor: 'pointer' }} />
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <ShoppingBag size={20} />
          <span style={{ position: 'absolute', top: -8, right: -8, background: 'var(--primary-color)', color: 'white', fontSize: '0.6rem', padding: '2px 5px', borderRadius: '50%' }}>0</span>
        </div>
        
        {user ? (
          // --- 로그인 상태 ---
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>
              <span style={{ color: 'var(--primary-color)' }}>{user.name}</span>님 환영합니다.
            </span>
            <button 
              onClick={handleLogout}
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-muted)', fontSize: '0.85rem' }}
            >
              <LogOut size={16} /> 로그아웃
            </button>
          </div>
        ) : (
          // --- 로그아웃 상태 ---
          <>
            <Link to="/login" style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 700 }}>LOGIN</Link>
            <Link to="/signup" className="btn btn-orange" style={{ padding: '8px 15px', color: 'white', fontSize: '0.8rem' }}>JOIN</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
