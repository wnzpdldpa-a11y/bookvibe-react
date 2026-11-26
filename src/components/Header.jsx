import { useState } from 'react';
import { Link } from 'react-router-dom';
import Brand from './Brand.jsx';
import { useApp } from '../AppContext.jsx';

const links = [
  ['/#home', '홈'],
  ['/#today-book', '오늘의 추천'],
  ['/#genre-curation', '장르별 추천'],
  ['/#book-cafe-bgm', '북카페 BGM'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user } = useApp();
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <Brand />
      <button className="menu-toggle" type="button" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={open} onClick={() => setOpen(o => !o)}>☰</button>
      <nav className={`main-nav${open ? ' open' : ''}`} aria-label="주 메뉴">
        {links.map(([to, label]) => <Link key={to} to={to} className="nav-link" onClick={close}>{label}</Link>)}
        {user
          ? <Link to="/mypage" className="nav-link" onClick={close}>마이페이지</Link>
          : <Link to="/login" className="nav-link" onClick={close}>로그인/회원가입</Link>}
      </nav>
    </header>
  );
}
