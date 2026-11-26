import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Brand from '../components/Brand.jsx';
import { useApp } from '../AppContext.jsx';
import { interests } from '../data.js';
import { KEYS, read, write } from '../storage';

export default function Signup() {
  const { setUser } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nickname: '', email: '', password: '', interest: interests[0] });
  const [error, setError] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    const email = form.email.trim().toLowerCase();
    const users = read(KEYS.users, []);
    if (users.some(u => u.email.toLowerCase() === email)) return setError('이미 가입된 이메일입니다. 로그인해 주세요.');
    if (form.password.length < 8) return setError('비밀번호는 8자 이상 입력해 주세요.');
    const joined = new Date().toISOString().slice(0, 10).replaceAll('-', '.');
    const nickname = form.nickname.trim();
    write(KEYS.users, [...users, { nickname, email, password: form.password, interest: form.interest, joined }]);
    setUser({ nickname, email, interest: form.interest, joined });
    navigate('/mypage');
  };

  return (
    <main className="auth-page">
      <div className="auth-box">
        <Brand className="auth-brand" />
        <h1 className="auth-title">회원가입</h1>
        <form className="auth-form" onSubmit={submit}>
          <div className="field"><label htmlFor="nickname">닉네임</label>
            <input id="nickname" name="nickname" required value={form.nickname} onChange={change} /></div>
          <div className="field"><label htmlFor="email">이메일</label>
            <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={change} /></div>
          <div className="field"><label htmlFor="password">비밀번호</label>
            <input id="password" name="password" type="password" required autoComplete="new-password" value={form.password} onChange={change} /></div>
          <div className="field"><label htmlFor="interest">관심 장르</label>
            <select id="interest" name="interest" value={form.interest} onChange={change}>
              {interests.map(i => <option key={i} value={i}>{i}</option>)}
            </select></div>
          <p className="auth-error" role="alert">{error}</p>
          <button className="auth-submit" type="submit">가입하기</button>
        </form>
        <p className="auth-switch">이미 회원이신가요? <Link to="/login">로그인</Link></p>
      </div>
    </main>
  );
}
