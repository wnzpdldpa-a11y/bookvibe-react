import { useState } from 'react';
import { Link } from 'react-router-dom';
import BookCard from '../components/BookCard.jsx';
import { useApp } from '../AppContext.jsx';
import { books, genres, tracks } from '../data.js';

const Heading = ({ kicker, title, sub }) => (
  <div className="section-heading">
    <p className="section-kicker">{kicker}</p>
    <h2>{title}</h2>
    <p>{sub}</p>
  </div>
);

function Hero() {
  return (
    <section className="hero" id="home" aria-label="BookVibe 소개">
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
        <h1>당신의 하루에 어울리는<br />한 잔의 책을 블렌딩합니다.</h1>
        <p className="hero-description">오늘의 기분과 취향에 맞춰, 당신에게 필요한 이야기를 찾아드립니다.<br />BookVibe와 함께 일상에 작은 쉼표를 더해보세요.</p>
        <div className="hero-actions">
          <Link className="button button-gold" to="/#today-book">오늘의 추천도서 보기</Link>
          <Link className="button button-dark" to="/#genre-curation">장르별 추천도서 보기</Link>
        </div>
      </div>
      <Link className="scroll-cue" to="/#today-book" aria-label="오늘의 추천으로 이동">↓</Link>
    </section>
  );
}

function TodayBook() {
  const { wishlist, toggleWishlist } = useApp();
  const saved = wishlist.includes('today');
  const meta = [['저자', '발타자르 그라시안'], ['번역', '차재호'], ['발행', '2022.10.25'], ['출판', '서교출판사']];
  return (
    <section className="today-section section-anchor" id="today-book">
      <Heading kicker="A BOOK FOR TODAY" title="Today Book" sub="오늘의 당신에게 건네는 한 권의 책" />
      <article className="today-card">
        <div className="today-cover-wrap"><img src="/assets/books/today-wisdom.jpg" alt="지혜의 기술 책 표지" className="today-cover" /></div>
        <div className="today-info">
          <div className="today-title-line">
            <h3>지혜의 기술</h3>
            <p>나의 가치를 올리고 당신의 성공을 보장하는 253가지</p>
          </div>
          <dl className="book-meta">
            {meta.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
          </dl>
          <div className="book-intro">
            <h4>책 소개</h4>
            <p>지혜는 자신이 경험한 것을 현명한 선택과 행동으로 바꾸는 능력입니다. 이 책은 일상에서 마주하는 다양한 상황 속에서 자신을 지키고, 관계를 이해하며, 더 나은 선택을 할 수 있도록 도와줍니다.</p>
          </div>
          <div className="today-actions">
            <Link className="small-button primary" to="/#genre-curation">최저가 찾기</Link>
            <button className={`small-button wishlist-btn${saved ? ' is-saved' : ''}`} type="button" aria-pressed={saved} onClick={() => toggleWishlist('today')}>
              {saved ? '♥ 위시리스트 담김' : '♡ 위시리스트'}
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}

function GenreCuration() {
  const [genre, setGenre] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const filtered = books.filter(b => genre === 'all' || b.genre === genre);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section className="genre-section section-anchor" id="genre-curation">
      <Heading kicker="FIND YOUR VIBE" title="장르별 맞춤 큐레이션" sub="지금 읽고 싶은 이야기를 골라보세요." />
      <div className="genre-tabs" role="group" aria-label="책 장르 필터">
        {genres.map(g => (
          <button key={g.key} className={`genre-tab${genre === g.key ? ' active' : ''}`} type="button" aria-pressed={genre === g.key}
            onClick={() => { setGenre(g.key); setShowAll(false); }}>{g.label}</button>
        ))}
      </div>
      <div className="book-grid" aria-live="polite">
        {visible.length
          ? visible.map(book => <BookCard key={book.id} book={book} />)
          : <p className="empty-state">이 장르의 추천 도서를 준비 중입니다.</p>}
      </div>
      {filtered.length > 6 && (
        <button className="more-button" type="button" onClick={() => setShowAll(s => !s)}>
          {showAll ? '접기 −' : <>추천도서 더보기 <span aria-hidden="true">＋</span></>}
        </button>
      )}
    </section>
  );
}

function BookCafeBgm() {
  const [current, setCurrent] = useState(1);
  const select = i => setCurrent((i + tracks.length) % tracks.length);
  const track = tracks[current];
  return (
    <section className="bgm-section section-anchor" id="book-cafe-bgm">
      <Heading kicker="A LITTLE MUSIC, A LOT OF STORIES" title="독서할 때 듣기 좋은 북카페 BGM" sub="조용히 책에 몰입할 수 있도록 도와주는 감성적인 사운드를 준비했습니다." />
      <div className="bgm-carousel">
        <button className="carousel-arrow prev" type="button" aria-label="이전 음악" onClick={() => select(current - 1)}>‹</button>
        {tracks.map((t, i) => (
          <button key={t.image} className={`bgm-thumb${i === current ? ' selected' : ''}`} type="button" aria-label={t.label} onClick={() => select(i)}>
            <img src={t.image} alt={t.alt} />
          </button>
        ))}
        <button className="carousel-arrow next" type="button" aria-label="다음 음악" onClick={() => select(current + 1)}>›</button>
      </div>
      <div className="track-card">
        <p className="track-label">NOW PLAYING · BOOKCAFE PLAYLIST</p>
        <h3>{track.title}</h3>
        <p style={{ whiteSpace: 'pre-line' }}>{track.description}</p>
        <p className="demo-note">※ 포트폴리오 시안입니다. 실제 음악 재생 기능은 연결되어 있지 않습니다.</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <TodayBook />
      <GenreCuration />
      <BookCafeBgm />
    </main>
  );
}
