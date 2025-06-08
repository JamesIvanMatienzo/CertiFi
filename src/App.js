import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import DocumentUpload from './components/DocumentUpload';
import DocumentList from './components/DocumentList';
import './App.css';

import LandingPage from './Pages/Landing Page/Landing';
import LoginPage from './Auth/Login Page/Login';
import SignupPage from './Auth/Signup Page/Signup';
import Dashboard from './Pages/Dashboard Page/Dashboard';


const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/contact" element={<LandingPage />} />
        <Route path="/forgot-password" element={<LoginPage />} />
        <Route path="/dashboard/:role" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <main>
        <DocumentUpload />
        <DocumentList />
      </main>
    </AuthProvider>
  );
};

export default App;
