import React, { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const parseJwt = (token) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(window.atob(base64));
  } catch {
    return null;
  }
};

const getInitialUser = () => {
  try {
    const stored = JSON.parse(localStorage.getItem('imUser')) || null;
    if (!stored?.token) return stored;

    const decoded = parseJwt(stored.token);
    if (decoded?.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('imUser');
      return null;
    }

    return stored;
  } catch {
    localStorage.removeItem('imUser');
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialUser);

  const login = (userData) => {
    localStorage.setItem('imUser', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('imUser');
    setUser(null);
  };

  const updateUser = (updates) => {
    setUser((currentUser) => {
      const updated = { ...(currentUser || {}), ...updates };
      localStorage.setItem('imUser', JSON.stringify(updated));
      return updated;
    });
  };

  const value = useMemo(() => ({ user, login, logout, updateUser }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
