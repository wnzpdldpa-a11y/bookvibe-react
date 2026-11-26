import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext.jsx';
import { KEYS, read, write } from '../storage';

const defaultQuotes = [
  { text: '우리가 누군가의 손을 잡고 걸어갈 때, 세상은 조금 더 따뜻한 온도를 갖게 됩니다.', source: '하태완, 「모든 순간이 너였다」' },
  { text: '행복이란 손에 쥐었을 때는 작아 보이지만, 놓치고 나면 얼마나 크고 소중한지 알게 되는 법이다.', source: '이미예, 「달러구트 꿈 백화점」' },
];

export default function MyPage() {
  const { user, setUser, wishlist, showToast } = useApp();
  const navigate = useNavigate();
  const [quotes, setQuotes] = useState(() => read(KEYS.quotes, defaultQuotes));
  const [formOpen, setFormOpen] = useState(false);
  const [draft, setDraft] = useState({ text: '', source: '' });

  useEffect(() => write(KEYS.quotes, quotes), [quotes]);

  if (!user) return <Navigate to="/login" replace />;

  const addQuote = e => {
    e.preventDefault();
    const text = draft.text.trim(), source = draft.source.trim();
    if (!text || !source) return;
    setQuotes([...quotes, { text, source }]);
    setDraft({ text: '', source: '' });
    setFormOpen(false);
    showToast('책 속 문장을 저장했습니다.');
  };
  const removeQuote = index => { setQuotes(quotes.filter((_, i) => i !== index)); showToast('문장을 삭제했습니다.'); };
  const cancel = () => { setDraft({ text: '', source: '' }); setFormOpen(false); };
  const logout = () => { setUser(null); navigate('/'); };

  return (
    <main className="mypage-main">
      <h1 className="mypage-title">마이페이지</h1>
      <button type="button" className="button-small secondary" style={{ margin: '0 0 18px auto', display: 'block' }} onClick={logout}>로그아웃</button>

      <section className="profile-card">
        <div className="avatar" aria-hidden="true">📚</div>
        <div className="profile-info">
          <h2>{user.nickname} 님</h2>
          <p>가입일 {user.joined || '가입일 정보 없음'}<span className="interest">취향 : #{user.interest || '책큐레이션'} #나만의책장</span></p>
        </div>
        <div className="profile-stats">
          <div className="stat"><strong>{wishlist.length}권</strong><span>위시리스트</span></div>
          <div className="stat"><strong>{quotes.length}개</strong><span>책 속 문장</span></div>
        </div>
      </section>

      <section className="quote-panel">
        <div className="panel-heading">
          <h2>내가 저장한 책 속 문장</h2>
          <button type="button" className="text-button" onClick={() => setFormOpen(o => !o)}>＋ 문장 추가</button>
        </div>
        <form className={`quote-form${formOpen ? ' open' : ''}`} onSubmit={addQuote}>
          <textarea placeholder="기억하고 싶은 문장을 입력하세요" value={draft.text} onChange={e => setDraft({ ...draft, text: e.target.value })} autoFocus={formOpen} />
          <input placeholder="출처 (예: 저자, 「책 제목」)" value={draft.source} onChange={e => setDraft({ ...draft, source: e.target.value })} />
          <div className="quote-form-actions">
            <button type="button" className="button-small secondary" onClick={cancel}>취소</button>
            <button type="submit" className="button-small primary">저장</button>
          </div>
        </form>
        <div className="quote-grid">
          {quotes.map((q, i) => (
            <article className="quote-item" key={`${q.source}-${i}`}>
              <blockquote>“{q.text}”</blockquote>
              <cite>{q.source}</cite>
              <button type="button" className="quote-delete" aria-label="문장 삭제" onClick={() => removeQuote(i)}>삭제</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
