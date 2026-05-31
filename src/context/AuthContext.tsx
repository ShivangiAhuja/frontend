'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { getToken, getUser, setToken, setUser, removeToken } from '@/lib/auth';
import api from '@/lib/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
  updateUser: (userData: User) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setLocalUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const token = getToken();
      if (!token) {
        setLocalUser(null);
        setLoading(false);
        return;
      }
      const response = await api.get('/auth/me');
      const userData = response.data.data || response.data;
      setLocalUser(userData);
      setUser(userData);
    } catch (error) {
      console.error('Failed to fetch user profiles:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = getToken();
    const cachedUser = getUser();
    
    if (token && cachedUser) {
      setLocalUser(cachedUser);
      setLoading(false);
      // Fetch latest profile in background
      refreshUser();
    } else {
      setLoading(false);
    }

    const handleAuthChange = () => {
      const activeToken = getToken();
      const activeUser = getUser();
      if (activeToken && activeUser) {
        setLocalUser(activeUser);
      } else {
        setLocalUser(null);
      }
    };

    window.addEventListener('auth-status-change', handleAuthChange);
    return () => {
      window.removeEventListener('auth-status-change', handleAuthChange);
    };
  }, []);

  const login = (token: string, userData: User) => {
    setToken(token);
    setUser(userData);
    setLocalUser(userData);
    window.dispatchEvent(new Event('auth-status-change'));
  };

  const logout = () => {
    removeToken();
    setLocalUser(null);
    window.dispatchEvent(new Event('auth-status-change'));
  };

  const updateUser = (userData: User) => {
    setUser(userData);
    setLocalUser(userData);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
export default useAuth;
