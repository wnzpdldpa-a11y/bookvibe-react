export const KEYS = {
  current: 'bookvibe-current-user',
  users: 'bookvibe-users',
  quotes: 'bookvibe-quotes',
  wishlist: 'bookvibe-wishlist',
};
export const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
export const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
