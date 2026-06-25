import { createContext, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { authService } from '../services/authService.js';
import { useToast } from './ToastContext.jsx';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('commercehub-session', null);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const login = (credentials, redirectTo = '/dashboard') => {
    const signedInUser = authService.login(credentials);
    setUser(signedInUser);
    showToast({ title: 'Welcome back', message: `Signed in as ${signedInUser.name}.` });
    navigate(redirectTo);
  };

  const register = (values) => {
    const registeredUser = authService.register(values);
    setUser(registeredUser);
    showToast({ title: 'Account created', message: 'Your CommerceHub account is ready.' });
    navigate('/dashboard');
  };

  const logout = () => {
    setUser(null);
    showToast({ title: 'Signed out', message: 'You have been signed out.', type: 'info' });
    navigate('/');
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
