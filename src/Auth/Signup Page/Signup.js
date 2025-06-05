import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Users, Globe } from 'lucide-react';
import './Signup.css';

const certiFiFeatures = [
  {
    icon: <ShieldCheck size={96} />,
    title: "Blockchain Authentication",
    description: "Securely issue, verify, and manage digital certifications and identity records using cutting-edge blockchain technology.",
  },
  {
    icon: <Zap size={96} />,
    title: "Dynamic Management",
    description: "Efficiently handle a wide range of digital credentials with robust tools for issuance and verification.",
  },
  {
    icon: <Users size={96} />,
    title: "Multi-Sector Versatility",
    description: "Supports healthcare, professional credentials, government records, and personal identity proofs, not just education.",
  },
  {
    icon: <Globe size={96} />,
    title: "Decentralized Trust",
    description: "All certifications and identity records are anchored in a decentralized system, ensuring trust and immutability.",
  },
];

function FeatureSlide({ icon, title, description, isActive }) {
  return (
    <div className={`feature-slide ${isActive ? 'active' : ''}`}>
      <div className="feature-slide-icon">
        {React.cloneElement(icon, { className: `feature-icon-svg ${isActive ? 'active' : ''}` })}
      </div>
      <h3 className="feature-slide-title">{title}</h3>
      <p className="feature-slide-description">{description}</p>
    </div>
  );
}

const Signup = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentFeatureIndex, setCurrentFeatureIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeatureIndex((prevIndex) =>
        (prevIndex + 1) % certiFiFeatures.length
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://your-backend-api.com/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Signup successful:', data);
        window.location.href = '/login';
      } else {
        console.error('Signup failed:', data.message || 'Unknown error');
        setError(data.message || 'Failed to create account. Please try again.');
      }
    } catch (err) {
      console.error('Network error or unexpected issue:', err);
      setError('Could not connect to the server. Please check your internet or try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <main className="main-content">
        <div className="main-box">
          <div className="left-pane">
            <div className="slideshow-container">
              {certiFiFeatures.map((feature, index) => (
                <FeatureSlide
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  isActive={index === currentFeatureIndex}
                />
              ))}
            </div>
          </div>
          <div className="right-pane">
            <div className="login-box">
              <img src="/CertiFi_Logo.png" alt="CertiFi Logo" className="logo" />
              <h2 className="title">Create Your Account</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <div className="input-icon-wrapper">
                    <span className="input-icon">
                      <i className="fa-solid fa-envelope"></i>
                    </span>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="luke@gmail.com"
                      value={email}
                      onChange={handleEmailChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <div className="input-icon-wrapper">
                    <span className="input-icon">
                      <i className="fa-solid fa-user"></i>
                    </span>
                    <input
                      type="text"
                      id="username"
                      name="username"
                      placeholder="Choose a username"
                      value={username}
                      onChange={handleUsernameChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="input-icon-wrapper">
                    <span className="input-icon">
                      <i className="fa-solid fa-lock"></i>
                    </span>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={handlePasswordChange}
                      required
                    />
                    <span className="input-icon right">
                      <i className="fa-solid fa-eye"></i>
                    </span>
                  </div>
                </div>
                <button type="submit" className="login-button" disabled={loading}>
                  {loading ? 'Signing Up...' : 'Sign Up'}
                </button>
                {error && <p className="error-message" style={{ color: '#ff6b6b', textAlign: 'center', marginTop: '1rem' }}>{error}</p>}
              </form>
              <p className="text-link" style={{ marginTop: '1rem' }}>
                Already have an account? <a href="/login">Login here</a>
              </p>
              <p className="text-link">Are you an Institution or Verifier? <a href="#">Contact us now!</a></p>
            </div>
          </div>
        </div>
      </main>
      <footer className="footer">
        &copy; 2024 CertiFi. All rights reserved.
      </footer>
    </div>
  );
};

export default Signup;
