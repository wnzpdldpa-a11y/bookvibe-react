import { Link } from 'react-router-dom';

export default function Brand({ className = '' }) {
  return (
    <Link className={`brand ${className}`} to="/#home" aria-label="BookVibe 홈으로 이동">
      <span className="brand-icon" aria-hidden="true"><img src="/assets/icon/coffee-mug.png" alt="" /></span>
      <span className="brand-copy"><span className="brand-name">BookVibe</span><small>CURATED FOR YOU</small></span>
    </Link>
  );
}
