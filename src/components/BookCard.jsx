import { useApp } from '../AppContext.jsx';

export default function BookCard({ book }) {
  const { wishlist, toggleWishlist, showToast } = useApp();
  const saved = wishlist.includes(book.id);
  return (
    <article className="book-card">
      <span className="book-genre">{book.genreLabel}</span>
      <img className="book-cover" src={book.image} alt={`${book.title} 책 표지`} loading="lazy" />
      <p className="book-author">저자　{book.author}</p>
      <h3>{book.title}</h3>
      <p className="book-description">{book.description}</p>
      <div className="book-card-actions">
        <a className="detail-button" href="#today-book" onClick={e => { e.preventDefault(); showToast(`'${book.title}' 상세 페이지는 준비 중입니다.`); }}>책 자세히 보기</a>
        <button className={`card-wishlist${saved ? ' is-saved' : ''}`} type="button" aria-pressed={saved} onClick={() => toggleWishlist(book.id)}>
          {saved ? '♥ 담김' : '♡ 위시리스트'}
        </button>
      </div>
    </article>
  );
}
