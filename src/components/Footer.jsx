import { Link } from 'react-router-dom';
import Brand from './Brand.jsx';

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner">
        <Brand className="footer-brand" />
        <div className="footer-copy">
          <p>수많은 책 속에서 당신만을 위한 한 권의 이야기를 정성껏 큐레이션합니다.<br />지친 일상에 머무는 작은 쉼표, 북 바이브와 함께 책의 세계를 만나보세요.</p>
          <div className="footer-meta">
            <span>사업자번호 : 123-45-67890</span>
            <span>Tel : 02-1234-5678</span>
            <span>주소 : 서울특별시 강서구 북카페 149</span>
          </div>
        </div>
        <div className="social-links">
          <Link to="/#footer" aria-label="인스타그램">◎</Link>
          <Link to="/#footer" aria-label="유튜브">▶</Link>
        </div>
      </div>
      <p className="copyright">© 2026 BookVibe. Portfolio project.</p>
    </footer>
  );
}
