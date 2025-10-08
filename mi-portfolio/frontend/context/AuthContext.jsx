import React, { createContext, useState, useContext, useEffect } from 'react';
import { loginUser, registerUser, setAuthToken } from '../services/api';
import { Platform } from 'react-native';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({ token: null, user: null });

  const login = async (email, password) => {
    try {
      const response = await loginUser({ email, password });
      const { token, role } = response.data;
      const user = { email, role };
      
      setAuth({ token, user });
      setAuthToken(token);
      
      if (Platform.OS === 'web') {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
      }
      return { success: true };
    } catch (error) {
      console.error('Error en el login:', error.response?.data?.message || error.message);
      return { success: false, message: error.response?.data?.message || 'Error en el servidor.' };
    }
  };

  const register = async (email, password) => {
    try {
      const response = await registerUser({ email, password });
      return { success: true, message: response.data.message };
    } catch (error) {
      console.error('Error en el registro:', error.response?.data?.message || error.message);
      return { success: false, message: error.response?.data?.message || 'Error en el servidor.' };
    }
  };

  const logout = () => {
    setAuth({ token: null, user: null });
    setAuthToken(null);
    if (Platform.OS === 'web') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  };

  useEffect(() => {
    if (Platform.OS === 'web') {
      const token = localStorage.getItem('token');
      const userString = localStorage.getItem('user');
      if (token && userString) {
        const user = JSON.parse(userString);
        setAuth({ token, user });
        setAuthToken(token);
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...auth, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};