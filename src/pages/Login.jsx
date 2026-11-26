import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Brand from '../components/Brand.jsx';
import { useApp } from '../AppContext.jsx';
import { KEYS, read } from '../storage';

export default function Login() {
  const { setUser } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    const email = form.email.trim().toLowerCase();
    const found = read(KEYS.users, []).find(u => u.email.toLowerCase() === email && u.password === form.password);
    if (!found) return setError('이메일 또는 비밀번호를 확인해 주세요. 가입한 계정이 없다면 회원가입을 진행해 주세요.');
    setUser({ email: found.email, nickname: found.nickname, interest: found.interest, joined: found.joined });
    navigate('/mypage');
  };

  return (
    <main className="auth-page">
      <div className="auth-box">
        <Brand className="auth-brand" />
        <h1 className="auth-title">로그인</h1>
        <form className="auth-form" onSubmit={submit}>
          <div className="field"><label htmlFor="email">이메일</label>
            <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={change} /></div>
          <div className="field"><label htmlFor="password">비밀번호</label>
            <input id="password" name="password" type="password" required autoComplete="current-password" value={form.password} onChange={change} /></div>
          <p className="auth-error" role="alert">{error}</p>
          <button className="auth-submit" type="submit">로그인</button>
        </form>
        <p className="auth-switch">아직 회원이 아니신가요? <Link to="/signup">회원가입</Link></p>
        <p className="auth-note">포트폴리오용 데모입니다. 입력한 정보는 이 브라우저에만 저장됩니다.</p>
      </div>
    </main>
  );
}
