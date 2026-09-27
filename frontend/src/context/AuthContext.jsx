import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../utils/api';
import { jsonServerUrl } from '../utils/jsonServer';

const AuthContext = createContext(null);

const isBackendUnreachable = (error) =>
  !error.response || [502, 503, 504].includes(error.response.status);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const persistSession = (userData, token) => {
    localStorage.setItem('ayu_token', token);
    localStorage.setItem('ayu_currentUser', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
  };

  const checkAuth = async () => {
    const token = localStorage.getItem('ayu_token');
    const savedUser = localStorage.getItem('ayu_currentUser');

    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        logout();
      }
    }
    setLoading(false);
  };

  const loginViaJsonServer = async (identifier, password) => {
    const response = await fetch(jsonServerUrl('users'));
    if (!response.ok) {
      throw new Error('Could not reach login service');
    }
    const users = await response.json();
    const value = String(identifier).trim().toLowerCase();
    const found = users.find(
      (entry) =>
        entry.email?.toLowerCase() === value || entry.username?.toLowerCase() === value
    );

    if (!found || String(found.password) !== String(password)) {
      return { success: false, error: 'Invalid email or password' };
    }

    const { password: _ignored, ...rest } = found;
    const userData = { ...rest, _id: rest._id || rest.id };
    persistSession(userData, `mock-${userData._id}`);
    return { success: true, user: userData };
  };

  const registerViaJsonServer = async (username, email, password) => {
    const listRes = await fetch(jsonServerUrl('users'));
    if (!listRes.ok) {
      throw new Error('Could not reach signup service');
    }
    const users = await listRes.json();
    const exists = users.some(
      (entry) =>
        entry.email?.toLowerCase() === email.toLowerCase() ||
        entry.username?.toLowerCase() === username.toLowerCase()
    );
    if (exists) {
      return { success: false, error: 'User already exists' };
    }

    const createRes = await fetch(jsonServerUrl('users'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    });
    if (!createRes.ok) {
      throw new Error('Registration failed');
    }
    const created = await createRes.json();
    const { password: _ignored, ...rest } = created;
    const userData = { ...rest, _id: rest._id || rest.id };
    persistSession(userData, `mock-${userData._id}`);
    return { success: true, user: userData };
  };

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, ...userData } = response.data;
      persistSession(userData, token);
      return { success: true, user: userData };
    } catch (error) {
      if (isBackendUnreachable(error)) {
        try {
          return await loginViaJsonServer(email, password);
        } catch (fallbackError) {
          return { success: false, error: fallbackError.message || 'Login failed' };
        }
      }

      const message =
        error.response?.data?.message ||
        error.message ||
        'Login failed';
      return { success: false, error: message };
    }
  };

  const register = async (username, email, password) => {
    try {
      const response = await api.post('/auth/register', { username, email, password });
      const { token, ...userData } = response.data;
      persistSession(userData, token);
      return { success: true, user: userData };
    } catch (error) {
      if (isBackendUnreachable(error)) {
        try {
          return await registerViaJsonServer(username, email, password);
        } catch (fallbackError) {
          return { success: false, error: fallbackError.message || 'Registration failed' };
        }
      }

      const message =
        error.response?.data?.message ||
        error.message ||
        'Registration failed';
      return { success: false, error: message };
    }
  };

  const logout = () => {
    localStorage.removeItem('ayu_token');
    localStorage.removeItem('ayu_currentUser');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (profileData) => {
    try {
      let updatedUser = { ...user, ...profileData };
      const token = localStorage.getItem('ayu_token');

      if (token && !token.startsWith('mock-')) {
        try {
          const response = await api.put('/auth/profile', profileData);
          if (response.data) {
            updatedUser = { ...updatedUser, ...response.data };
          }
        } catch (apiErr) {
          console.warn('Backend profile update error, persisting locally:', apiErr.message);
        }
      } else if (token && token.startsWith('mock-')) {
        const id = token.replace('mock-', '');
        await fetch(jsonServerUrl(`users/${id}`), {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(profileData)
        }).catch(err => console.error("Mock backend patch failed", err));
      }

      persistSession(updatedUser, token || `local-${Date.now()}`);
      return { success: true, user: updatedUser };
    } catch (error) {
      console.error("Failed to update profile", error);
      return { success: false, error: 'Failed to update profile' };
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    checkAuth,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
