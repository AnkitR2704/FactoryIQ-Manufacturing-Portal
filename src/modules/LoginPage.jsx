import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Factory, Lock, User, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useRole } from '../context/RoleContext';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('Executive');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useRole();

  const handleLogin = (e) => {
    e.preventDefault();
    login(selectedRole);

    if (selectedRole === 'Customer') {
      navigate('/analytics/customer');
    } else if (selectedRole === 'Quality') {
      navigate('/quality');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-icon">
            <Factory size={40} color="var(--primary)" />
          </div>
          <h1>NEXGILE Enterprise</h1>
          <p>Manufacturing & Supply Chain Portal</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Work Email</label>
            <div className="input-wrapper">
              <User size={18} />
              <input
                type="email"
                placeholder="name@nexgile.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <Lock size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Access Role</label>
            <div className="input-wrapper">
              <ShieldCheck size={18} />
              <select
                className="role-select"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                required
              >
                <option value="Admin">Admin</option>
                <option value="Executive">Executive</option>
                <option value="Customer">Customer</option>
                <option value="Quality">Quality</option>
              </select>
            </div>
          </div>

          <div className="form-footer">
            <label className="remember-me">
              <input type="checkbox" /> <span>Remember for 30 days</span>
            </label>
            <a href="#forgot" className="forgot-link">Forgot password?</a>
          </div>

          <button type="submit" className="login-btn">
            Sign In to {selectedRole} Portal
          </button>
        </form>

        <div className="login-help">
          <p>Don't have access? <a href="#contact">Contact IT Support</a></p>
        </div>
      </div>

      <div className="login-footer-text">
        &copy; 2026 NEXGILE Systems Inc. All rights reserved. Secure Enterprise Access.
      </div>
    </div>
  );
};

export default LoginPage;
