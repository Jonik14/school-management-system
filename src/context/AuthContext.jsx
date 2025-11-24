// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('school_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password, userType) => {
    setLoading(true);
    
    // Simulate API call with timeout
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock user data based on user type
      const mockUsers = {
        admin: {
          id: 1,
          name: 'Admin User',
          email: 'admin@edumanage.edu',
          role: 'admin',
          avatar: 'A'
        },
        staff: {
          id: 2,
          name: 'John Doe',
          email: 'john.doe@edumanage.edu',
          role: 'staff',
          subject: 'Mathematics',
          avatar: 'JD'
        },
        student: {
          id: 3,
          name: 'Emma Smith',
          email: 'emma.smith@edumanage.edu',
          role: 'student',
          grade: 'Grade 11',
          studentId: 'S2024001',
          avatar: 'ES'
        },
        parent: {
          id: 4,
          name: 'Parent Smith',
          email: 'parent.smith@edumanage.edu',
          role: 'parent',
          children: [3],
          avatar: 'PS'
        }
      };

      // Simple mock authentication (in real app, this would be API call)
      if (email === mockUsers[userType].email && password === 'password123') {
        const userData = mockUsers[userType];
        setUser(userData);
        localStorage.setItem('school_user', JSON.stringify(userData));
        setLoading(false);
        return { success: true, user: userData };
      } else {
        setLoading(false);
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      setLoading(false);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const logout = () => {
  setUser(null);
  localStorage.removeItem('school_user');
  // Optional: Redirect to login page after logout
  window.location.href = '/login';
};

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};