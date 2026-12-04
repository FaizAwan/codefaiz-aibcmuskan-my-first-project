import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ba_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('ba_token'));

  // Persist session in localStorage
  useEffect(() => {
    if (user && token) {
      localStorage.setItem('ba_user', JSON.stringify(user));
      localStorage.setItem('ba_token', token);
    } else {
      localStorage.removeItem('ba_user');
      localStorage.removeItem('ba_token');
    }
  }, [user, token]);

  const login = ({ user, token }) => {
    setUser(user);
    setToken(token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);