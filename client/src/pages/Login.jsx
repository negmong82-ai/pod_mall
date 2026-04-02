import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

// 공통 컴포넌트 임포트
import AuthCard from '../components/auth/AuthCard';
import AuthInput from '../components/auth/AuthInput';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        toast.success(`${data.user.name || '방문자'}님 환영합니다!`);
        navigate('/');
      } else {
        toast.error(data.message || "로그인 실패");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error("서버와 통신 중 오류가 발생했습니다.");
    }
  };

  return (
    <AuthCard 
      title="WELCOME BACK" 
      subtitle="당신만의 커스텀 세상을 다시 시작하세요."
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <AuthInput 
          icon={Mail} 
          type="email"
          name="email" 
          placeholder="이메일" 
          value={formData.email}
          onChange={handleChange} 
          required 
        />

        <AuthInput 
          icon={Lock} 
          type="password"
          name="password" 
          placeholder="비밀번호" 
          value={formData.password}
          onChange={handleChange} 
          required 
        />

        <div style={{ textAlign: 'right' }}>
          <Link to="/forgot-password" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            비밀번호를 잊으셨나요?
          </Link>
        </div>

        <button type="submit" className="btn btn-orange" style={{ width: '100%', marginTop: '20px', padding: '15px' }}>
          로그인
        </button>
      </form>

      <div style={{ marginTop: '30px', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        처음 오셨나요? <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: 700 }}>회원가입</Link>
      </div>
    </AuthCard>
  );
};

export default Login;
