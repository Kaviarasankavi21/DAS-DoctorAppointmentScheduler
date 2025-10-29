// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : Login.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 20-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Handles user authentication and role-based redirection to appropriate dashboards.
// ====================================================================================================

/**
 * Login Component
 * -------------------------------------------------------------------------
 * Provides a secure authentication interface for users to log in to the system.
 * Features include:
 * - Email/username and password authentication
 * - Role-based redirection after login
 * - Persistent session management
 * - Form validation and error handling
 * 
 * Supports three user roles: Admin, Doctor, and Patient, each with their
 * respective dashboard views.
 */

import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login, getStoredUser } from '../services/authService';

/**
 * Login Component
 * Manages user authentication and session handling
 * @returns {JSX.Element} Rendered login form interface
 */
export default function Login() {
  // ==============================
  // Component State Management
  // ==============================
  
  /**
   * Form and UI state management
   * @type {string} identifier - User's email or username
   * @type {string} password - User's password
   * @type {string} error - Authentication error message
   */
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  /**
   * Determines and navigates to the appropriate dashboard based on user role
   * @function goToRoleDashboard
   * @returns {void}
   */
  const goToRoleDashboard = () => {
    const user = getStoredUser();
    const role = (user?.role || user?.Role || user?.userRole || user?.type || '').toString().toLowerCase();
    if (role === 'admin') return navigate('/admin');
    if (role === 'doctor') return navigate('/doctor');
    if (role === 'patient') return navigate('/patient');
    return navigate('/home');
  };

  /**
   * Handles form submission and authentication
   * @async
   * @function onSubmit
   * @param {Event} e - Form submission event
   * @returns {Promise<void>}
   */
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(identifier, password);
      goToRoleDashboard();
    } catch (err) {
      setError(err?.response?.data || err?.response?.data?.message || 'Invalid credentials');
    }
  };

  /**
   * Effect hook to check for existing authentication
   * Redirects to appropriate dashboard if user is already logged in
   */
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      goToRoleDashboard();
    }
  }, []);

  // ==============================
  // Render
  // ==============================
  
  return (
    <div className="container py-5" style={{maxWidth: 480}}>
      <h2 className="mb-3">Login</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={onSubmit} className="vstack gap-3">
        <input
          id="login-identifier"
          name="identifier"
          className="form-control"
          placeholder="Email or Username"
          value={identifier}
          onChange={(e)=>setIdentifier(e.target.value)}
          autoComplete="username email"
          required
        />
        <input
          id="login-password"
          name="password"
          className="form-control"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
        <button className="btn btn-primary" type="submit">Login</button>
        <small>Don't have an account? <Link to="/register">Register</Link></small>
      </form>
    </div>
  );
}
