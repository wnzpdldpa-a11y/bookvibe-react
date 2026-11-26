import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { KEYS, read, write } from './storage';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [user, setUserState] = useState(() => read(KEYS.current, null));
  const [wishlist, setWishlist] = useState(() => read(KEYS.wishlist, []));
  const [toast, setToast] = useState({ message: '', show: false });
  const timer = useRef();

  const showToast = useCallback(message => {
    setToast({ message, show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2200);
  }, []);

  const setUser = next => {
    if (next) write(KEYS.current, next); else localStorage.removeItem(KEYS.current);
    setUserState(next);
  };

  const toggleWishlist = id => {
    const has = wishlist.includes(id);
    const next = has ? wishlist.filter(x => x !== id) : [...wishlist, id];
    write(KEYS.wishlist, next);
    setWishlist(next);
    showToast(has ? '위시리스트에서 삭제했습니다.' : '위시리스트에 담았습니다.');
  };

  return (
    <Ctx.Provider value={{ user, setUser, wishlist, toggleWishlist, showToast }}>
      {children}
      <div className={`toast${toast.show ? ' show' : ''}`} role="status" aria-live="polite">{toast.message}</div>
    </Ctx.Provider>
  );
}
