import { User } from '@/types';

export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('navdisha_token');
};

export const setToken = (token: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('navdisha_token', token);
};

export const removeToken = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('navdisha_token');
  localStorage.removeItem('navdisha_user');
};

export const getUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const userJson = localStorage.getItem('navdisha_user');
  if (!userJson) return null;
  try {
    return JSON.parse(userJson) as User;
  } catch {
    return null;
  }
};

export const setUser = (user: User): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('navdisha_user', JSON.stringify(user));
};

export const isAuthenticated = (): boolean => {
  return !!getToken();
};

export const logout = (): void => {
  removeToken();
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('auth-status-change'));
    window.location.href = '/login';
  }
};
