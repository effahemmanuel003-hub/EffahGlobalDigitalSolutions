import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../lib/api';

const AuthContext = createContext(null);

export const DEMO_USER = {
  id: 'demo',
  name: 'Demo Admin',
  username: 'admin',
  role: 'admin',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('effah_token');
    if (token === 'demo') {
      setUser(DEMO_USER);
      setLoading(false);
      return;
    }
    if (!token) {
      setLoading(false);
      return;
    }
    api('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('effah_token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (username, password) => {
    const data = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    localStorage.setItem('effah_token', data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const demoLogin = useCallback(() => {
    localStorage.setItem('effah_token', 'demo');
    setUser(DEMO_USER);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('effah_token');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, demoLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

