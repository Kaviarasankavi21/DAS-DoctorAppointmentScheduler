// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : Register.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 20-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Handles new user registration with role-based account creation.
// ====================================================================================================

/**
 * Register Component
 * -------------------------------------------------------------------------
 * Provides a user registration interface with form validation and submission.
 * Features include:
 * - Multi-step form for collecting user details
 * - Role-based registration (Patient by default)
 * - Form validation and error handling
 * - Responsive design with modern UI elements
 * 
 * After successful registration, users are redirected to the login page.
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register as registerUser } from '../services/authService';

/**
 * Register Component
 * Manages the user registration process and form state
 * @returns {JSX.Element} Rendered registration form interface
 */
export default function Register() {
  // ==============================
  // Component State Management
  // ==============================
  
  /**
   * Form state for user registration
   * @type {Object} form - Contains all form field values
   * @property {string} fullname - User's full name
   * @property {string} username - Unique username
   * @property {string} email - User's email address
   * @property {string} password - User's password
   * @property {string} gender - User's gender
   * @property {string} dateofbirth - User's date of birth
   * @property {string} phonenumber - User's contact number
   * @property {string} address - User's physical address
   * @property {string} role - User role (default: 'Patient')
   */
  const [form, setForm] = useState({
    fullname: '',
    username: '',
    email: '',
    password: '',
    gender: '',
    dateofbirth: '',
    phonenumber: '',
    address: '',
    role: 'Patient'
  });
  
  /**
   * UI state management
   * @type {string} error - Error message to display
   * @type {boolean} isLoading - Loading state during form submission
   */
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  /**
   * Handles input changes and updates form state
   * @function onChange
   * @param {Object} e - Change event from form inputs
   */
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  /**
   * Handles form submission and user registration
   * @async
   * @function onSubmit
   * @param {Event} e - Form submission event
   * @returns {Promise<void>}
   */
  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await registerUser(form);
      navigate('/login');
    } catch (err) {
      setError(err?.response?.data || err?.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  // ==============================
  // Render
  // ==============================
  
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      padding: '20px 0',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm border-0" style={{
              borderRadius: '8px',
              backgroundColor: '#ffffff'
            }}>
              {/* Header */}
              <div className="card-header text-center py-3" style={{
                backgroundColor: '#ffffff',
                borderBottom: '1px solid #e9ecef',
                borderRadius: '8px 8px 0 0'
              }}>
                <h4 className="mb-0" style={{color: '#333', fontWeight: '600'}}>
                  Create Account
                </h4>
                <small className="text-muted">Join our healthcare platform</small>
              </div>

              {/* Body */}
              <div className="card-body p-4">
                {error && (
                  <div className="alert alert-danger mb-3" style={{
                    borderRadius: '4px',
                    fontSize: '14px',
                    padding: '10px 12px'
                  }}>
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

                <form onSubmit={onSubmit}>
                  <div className="mb-3">
                    <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="fullname"
                      placeholder="Enter your full name"
                      value={form.fullname}
                      onChange={onChange}
                      maxLength={15}
                      style={{
                        borderRadius: '4px',
                        border: '1px solid #ced4da',
                        padding: '8px 12px',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                      Username <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="username"
                      placeholder="Choose a username"
                      value={form.username}
                      onChange={onChange}
                      maxLength={10}
                      required
                      style={{
                        borderRadius: '4px',
                        border: '1px solid #ced4da',
                        padding: '8px 12px',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={onChange}
                      maxLength={15}
                      style={{
                        borderRadius: '4px',
                        border: '1px solid #ced4da',
                        padding: '8px 12px',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                      Password <span className="text-danger">*</span>
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      placeholder="Choose a password"
                      value={form.password}
                      onChange={onChange}
                      maxLength={8}
                      required
                      style={{
                        borderRadius: '4px',
                        border: '1px solid #ced4da',
                        padding: '8px 12px',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                        Gender
                      </label>
                      <select
                        className="form-select"
                        name="gender"
                        value={form.gender}
                        onChange={onChange}
                        style={{
                          borderRadius: '4px',
                          border: '1px solid #ced4da',
                          padding: '8px 12px',
                          fontSize: '14px'
                        }}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        name="dateofbirth"
                        value={form.dateofbirth}
                        onChange={onChange}
                        style={{
                          borderRadius: '4px',
                          border: '1px solid #ced4da',
                          padding: '8px 12px',
                          fontSize: '14px'
                        }}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phonenumber"
                      placeholder="Enter phone number"
                      value={form.phonenumber}
                      onChange={onChange}
                      maxLength={10}
                      style={{
                        borderRadius: '4px',
                        border: '1px solid #ced4da',
                        padding: '8px 12px',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                      Role <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-select"
                      name="role"
                      value={form.role}
                      onChange={onChange}
                      required
                      style={{
                        borderRadius: '4px',
                        border: '1px solid #ced4da',
                        padding: '8px 12px',
                        fontSize: '14px'
                      }}
                    >
                      <option value="Patient">Patient</option>
                      <option value="Doctor">Doctor</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="form-label" style={{fontWeight: '500', color: '#333'}}>
                      Address
                    </label>
                    <textarea
                      className="form-control"
                      name="address"
                      placeholder="Enter your address"
                      value={form.address}
                      onChange={onChange}
                      rows="3"
                      style={{
                        borderRadius: '4px',
                        border: '1px solid #ced4da',
                        padding: '8px 12px',
                        fontSize: '14px',
                        resize: 'vertical'
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-primary w-100 mb-3"
                    style={{
                      borderRadius: '4px',
                      padding: '10px 16px',
                      fontWeight: '500',
                      fontSize: '16px',
                      backgroundColor: '#007bff',
                      borderColor: '#007bff'
                    }}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-user-plus me-2"></i>
                        Create Account
                      </>
                    )}
                  </button>

                  <div className="text-center">
                    <p className="mb-0" style={{fontSize: '14px', color: '#666'}}>
                      Already have an account?{' '}
                      <a
                        href="/login"
                        style={{
                          color: '#007bff',
                          textDecoration: 'none',
                          fontWeight: '500'
                        }}
                      >
                        Sign in here
                      </a>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
