// auth.js — helpers for storing/reading logged-in user from localStorage
// No JWT, just a plain object stored in browser

export const saveUser = (user) =>
  localStorage.setItem('lt_user', JSON.stringify(user));

export const getUser = () => {
  try { return JSON.parse(localStorage.getItem('lt_user')); }
  catch { return null; }
};

export const logout = () => localStorage.removeItem('lt_user');

export const isLoggedIn = () => !!getUser();

export const getRole = () => getUser()?.role || null;
// roles: ADMIN | DRIVER | CUSTOMER
