// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './components/Home';
import AdminPanel from './components/AdminPanel';
import StaffPortal from './components/StaffPortal';
import StudentPortal from './components/StudentPortal';
import ParentPortal from './components/ParentPortal';
import PortalSelection from './components/PortalSelection';
import Login from './components/Login';
import Unauthorized from './components/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';
import './index.css';

// Auth-aware navigation component
const AuthAwareApp = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/portal" element={<PortalSelection />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected Portal Routes */}
      <Route 
        path="/admin/*" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminPanel />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/staff/*" 
        element={
          <ProtectedRoute requiredRole="staff">
            <StaffPortal />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/student/*" 
        element={
          <ProtectedRoute requiredRole="student">
            <StudentPortal />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/parent/*" 
        element={
          <ProtectedRoute requiredRole="parent">
            <ParentPortal />
          </ProtectedRoute>
        } 
      />

      {/* Redirect authenticated users away from login */}
      <Route 
        path="/login" 
        element={
          isAuthenticated ? (
            <Navigate to={`/${user.role}`} replace />
          ) : (
            <Login />
          )
        } 
      />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AuthAwareApp />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;