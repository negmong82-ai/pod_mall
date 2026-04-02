import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, CheckCircle, User } from 'lucide-react';
import toast from 'react-hot-toast';

// 공통 컴포넌트 임포트
import AuthCard from '../components/auth/AuthCard';
import AuthInput from '../components/auth/AuthInput';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
    agreePrivacy: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("비밀번호가 일치하지 않습니다.");
      return;
    }
    if (!formData.agreeTerms || !formData.agreePrivacy) {
      toast.error("필수 약관에 동의해주세요.");
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("회원가입 완료! 로그인 해주세요.");
        navigate('/login');
      } else {
        toast.error(data.message || "회원가입 실패");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error("서버와 통신 중 오류가 발생했습니다.");
    }
  };

  return (
    <AuthCard 
      title="JOIN US" 
      subtitle="당신만의 오렌지 무드, 지금 바로 시작하세요."
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <AuthInput 
          icon={User} 
          name="name" 
          placeholder="성함 (실명 추천)" 
          value={formData.name}
          onChange={handleChange} 
          required 
        />

        <AuthInput 
          icon={Mail} 
          type="email"
          name="email" 
          placeholder="이메일 주소" 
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

        <AuthInput 
          icon={CheckCircle} 
          type="password"
          name="confirmPassword" 
          placeholder="비밀번호 확인" 
          value={formData.confirmPassword}
          onChange={handleChange} 
          required 
        />

        <div style={{ backgroundColor: '#fafafa', padding: '20px', borderRadius: '5px', marginTop: '10px' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '15px' }}>약관 동의</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', cursor: 'pointer' }}>
              <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} style={{ accentColor: 'var(--primary-color)' }} />
              이용약관 동의 <span style={{ color: 'var(--primary-color)' }}>(필수)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', cursor: 'pointer' }}>
              <input type="checkbox" name="agreePrivacy" checked={formData.agreePrivacy} onChange={handleChange} style={{ accentColor: 'var(--primary-color)' }} />
              개인정보처리방침 동의 <span style={{ color: 'var(--primary-color)' }}>(필수)</span>
            </label>
          </div>
        </div>

        <button type="submit" className="btn btn-orange" style={{ width: '100%', marginTop: '10px', padding: '15px' }}>
          회원가입 완료
        </button>
      </form>

      <div style={{ marginTop: '30px', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        계정이 있으신가요? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: 700 }}>로그인하기</Link>
      </div>
    </AuthCard>
  );
};

export default Signup;
