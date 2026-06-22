import { createContext, useContext, useState, useEffect } from 'react';
import { signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';
import api from '../services/api';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (token && savedUser) {
        try {
          // Verify token is still valid by fetching user data
          const response = await api.get('/auth/me');
          setCurrentUser(response.data.user);
        } catch (error) {
          console.error('Token validation failed:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setCurrentUser(null);
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  /**
   * Register with email and password
   */
  const register = async (userData) => {
    try {
      const { email, password, name, phoneNumber, role, adminCode } = userData;

      const response = await api.post('/auth/register', {
        name,
        email,
        password,
        phoneNumber,
        role,
        adminCode,
      });

      const { token, user } = response.data;

      // Store token and user in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setCurrentUser(user);

      toast.success('Registration successful!');
      return response.data;
    } catch (error) {
      console.error('Registration error:', error);
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      throw error;
    }
  };

  /**
   * Login with email and password
   */
  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const { token, user } = response.data;

      // Store token and user in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setCurrentUser(user);

      toast.success('Login successful!');
      return user;
    } catch (error) {
      console.error('Login error:', error);
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      throw error;
    }
  };

  /**
   * Login with Google (Firebase OAuth)
   */
  const loginWithGoogle = async () => {
    try {
      // Step 1: Sign in with Firebase Google OAuth
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      // Extract email from user.email or providerData (some Google accounts have email in providerData only)
      const email = firebaseUser.email || firebaseUser.providerData[0]?.email || null;

      // Step 2: Send Firebase user data to backend for JWT generation
      const response = await api.post('/auth/google', {
        firebaseUid: firebaseUser.uid,
        name: firebaseUser.displayName,
        email: email,
        photoURL: firebaseUser.photoURL || '',
      });

      const { token, user } = response.data;

      // Store token and user in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setCurrentUser(user);

      toast.success('Google sign-in successful!');
      return user;
    } catch (error) {
      console.error('Google sign-in error:', error);
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      throw error;
    }
  };

  /**
   * Logout
   */
  const logout = async () => {
    try {
      // Call backend logout endpoint
      await api.post('/auth/logout');

      // Sign out from Firebase (if Google user)
      if (auth.currentUser) {
        await firebaseSignOut(auth);
      }

      // Clear localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setCurrentUser(null);

      toast.success('Logged out successfully!');
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear local data even if backend call fails
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setCurrentUser(null);
    }
  };

  /**
   * Update user profile
   */
  const updateProfile = async (profileData) => {
    try {
      const response = await api.put('/auth/profile', profileData);
      const updatedUser = response.data.user;

      // Update localStorage and state
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);

      toast.success('Profile updated successfully!');
      return updatedUser;
    } catch (error) {
      console.error('Update profile error:', error);
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      throw error;
    }
  };

  /**
   * Check if user is admin
   */
  const isAdmin = () => {
    return currentUser?.role === 'admin';
  };

  /**
   * Check if user is customer
   */
  const isCustomer = () => {
    return currentUser?.role === 'customer';
  };

  const value = {
    currentUser,
    userData: currentUser, // Alias for backward compatibility
    register,
    login,
    loginWithGoogle,
    logout,
    updateProfile,
    isAdmin,
    isCustomer,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
