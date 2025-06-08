import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const TEST_ACCOUNTS = {
  'user@test.com': { password: 'user123', role: 'user' },
  'verifier@test.com': { password: 'verifier123', role: 'verifier' },
  'institution@test.com': { password: 'institution123', role: 'institution' }
};

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  
  const login = async (email, password) => {
    
    const account = TEST_ACCOUNTS[email];
    if (account && account.password === password) {
      const user = {
        email,
        role: account.role,
        id: '1'
      };
      setCurrentUser(user);
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    }
    throw new Error('Invalid credentials');
  };

  const signup = async (email, password, role) => {
    
    if (TEST_ACCOUNTS[email]) {
      throw new Error('Email already exists');
    }

    const user = {
      email,
      role: role || 'user', 
      id: Date.now().toString() 
    };
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
} 