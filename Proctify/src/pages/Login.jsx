import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login submitted:', { email, password, rememberMe });
        // Add your login logic here
    };

    const handleSocialLogin = (provider) => {
        console.log(`Login with ${provider}`);
        // Add social login logic here
    };

    return (
        <div className="login-container">
            <AnimatedBackground />

            <div className="login-content">
                {/* Left Section */}
                <div className="login-left">
                    {/* Logo */}
                    <div className="logo">
                        <div className="logo-icon">
                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
                                        <stop offset="50%" style={{ stopColor: '#7c3aed', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
                                    </linearGradient>
                                </defs>
                                <rect width="48" height="48" rx="12" fill="url(#logoGradient)" />
                                <path d="M18 14 H28 C32 14 34 16 34 20 C34 24 32 26 28 26 H22 V34 H18 V14 Z M22 18 V22 H27 C29 22 30 21.5 30 20 C30 18.5 29 18 27 18 H22 Z" fill="white" />
                                <circle cx="30" cy="30" r="3" fill="white" opacity="0.8" />
                            </svg>
                        </div>
                        <span className="logo-text">
                            <span style={{ '--i': 0 }}>P</span>
                            <span style={{ '--i': 1 }}>r</span>
                            <span style={{ '--i': 2 }}>o</span>
                            <span style={{ '--i': 3 }}>c</span>
                            <span style={{ '--i': 4 }}>t</span>
                            <span style={{ '--i': 5 }}>i</span>
                            <span style={{ '--i': 6 }}>f</span>
                            <span style={{ '--i': 7 }}>y</span>
                        </span>
                    </div>

                    {/* Hero Content */}
                    <div className="hero-content">
                        <h1 className="hero-title">
                            AI-Driven Assessment<br />
                            for the Modern Student
                        </h1>
                        <p className="hero-description">
                            Experience the future of testing with our intelligent exam platform.
                            Secure, adaptive, and designed to help you succeed.
                        </p>
                    </div>

                    {/* Trust Badge */}
                    <div className="trust-badge">
                        <div className="user-avatars">
                            <div className="avatar avatar-1">
                                <img src="https://i.pravatar.cc/150?img=1" alt="User 1" />
                            </div>
                            <div className="avatar avatar-2">
                                <img src="https://i.pravatar.cc/150?img=2" alt="User 2" />
                            </div>
                            <div className="avatar avatar-3">
                                <img src="https://i.pravatar.cc/150?img=3" alt="User 3" />
                            </div>
                            <div className="avatar avatar-count">
                                <span>+2k</span>
                            </div>
                        </div>
                        <div className="trust-text">
                            <strong>Trusted by Universities</strong>
                            <p>Join thousands of students worldwide</p>
                        </div>
                    </div>
                </div>

                {/* Right Section - Login Form */}
                <div className="login-right">
                    <div className="login-card">
                        <div className="card-header">
                            <h2>Welcome Back</h2>
                            <p>Ready for your assessment? Please enter your details.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="login-form">
                            {/* Email Input */}
                            <div className="form-group">
                                <label htmlFor="email">Email or Username</label>
                                <div className="input-wrapper">
                                    <Mail className="input-icon" size={20} />
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="student@university.edu"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <div className="input-wrapper">
                                    <Lock className="input-icon" size={20} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="toggle-password"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="form-footer">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    <span>Remember me</span>
                                </label>
                                <a href="#forgot" className="forgot-link">
                                    Forgot Password?
                                </a>
                            </div>

                            {/* Submit Button */}
                            <button type="submit" className="btn-primary">
                                Log In
                            </button>

                            {/* Divider */}
                            <div className="divider">
                                <span>Or continue with</span>
                            </div>

                            {/* Social Login */}
                            <div className="social-login">
                                <button
                                    type="button"
                                    className="btn-social"
                                    onClick={() => handleSocialLogin('Google')}
                                >
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M19.8 10.2273C19.8 9.52045 19.7364 8.83636 19.6182 8.18182H10.2V12.05H15.6109C15.3727 13.3 14.6636 14.3591 13.6091 15.0682V17.5773H16.8273C18.7091 15.8364 19.8 13.2727 19.8 10.2273Z" fill="#4285F4" />
                                        <path d="M10.2 20C12.9 20 15.1636 19.1045 16.8273 17.5773L13.6091 15.0682C12.7091 15.6682 11.5636 16.0227 10.2 16.0227C7.59545 16.0227 5.38636 14.2636 4.58636 11.9H1.25909V14.4909C2.91364 17.7591 6.29091 20 10.2 20Z" fill="#34A853" />
                                        <path d="M4.58636 11.9C4.38636 11.3 4.27273 10.6591 4.27273 10C4.27273 9.34091 4.38636 8.7 4.58636 8.1V5.50909H1.25909C0.572727 6.85909 0.2 8.38636 0.2 10C0.2 11.6136 0.572727 13.1409 1.25909 14.4909L4.58636 11.9Z" fill="#FBBC04" />
                                        <path d="M10.2 3.97727C11.6864 3.97727 13.0182 4.48182 14.0636 5.47273L16.9227 2.61364C15.1591 0.986364 12.8955 0 10.2 0C6.29091 0 2.91364 2.24091 1.25909 5.50909L4.58636 8.1C5.38636 5.73636 7.59545 3.97727 10.2 3.97727Z" fill="#EA4335" />
                                    </svg>
                                    Google
                                </button>
                                <button
                                    type="button"
                                    className="btn-social"
                                    onClick={() => handleSocialLogin('Microsoft')}
                                >
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M0 0H9.5V9.5H0V0Z" fill="#F25022" />
                                        <path d="M10.5 0H20V9.5H10.5V0Z" fill="#7FBA00" />
                                        <path d="M0 10.5H9.5V20H0V10.5Z" fill="#00A4EF" />
                                        <path d="M10.5 10.5H20V20H10.5V10.5Z" fill="#FFB900" />
                                    </svg>
                                    Microsoft
                                </button>
                            </div>

                            {/* Register Link */}
                            <p className="register-text">
                                Don't have an account?{' '}
                                <a href="#register" className="register-link">
                                    Register for free
                                </a>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
