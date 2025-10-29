// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : PatientDashboard.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 20-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Patient dashboard for managing appointments, viewing doctor availability,
//                and accessing personal health information.
// ====================================================================================================

/**
 * Patient Dashboard Component
 * -------------------------------------------------------------------------
 * Main interface for patients to:
 * - View and manage their appointments
 * - Book new appointments with doctors
 * - View doctor availability
 * - Access personal health records
 * - Update profile information
 * 
 * Features role-based access control and real-time appointment management.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Spinner, Alert, Badge, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getDoctors, getDoctor } from '../services/doctorsService';
import { getAppointments, getAppointmentsByPatient, bookAppointment, cancelAppointment, updateAppointmentStatus } from '../services/appointmentsService';
import { getStoredUser, logout } from '../services/authService';
import { getPatients, getPatient, createPatient } from '../services/patientsService';

/**
 * Main PatientDashboard functional component
 * Handles all patient-specific operations and state management
 * @returns {JSX.Element} Rendered patient dashboard interface
 */
export default function PatientDashboard() {
  const navigate = useNavigate();
  // ==============================
  // Component State Management
  // ==============================
  
  /**
   * Core data states for managing application data
   * @type {Array} doctors - List of available doctors
   * @type {Array} bookings - Patient's appointment bookings
   * @type {Object} currentPatient - Current logged-in patient's details
   */
  const [doctors, setDoctors] = useState([]);
  /**
   * UI State Management
   * -----------------
   * Controls loading states, errors, and success messages
   */
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookings, setBookings] = useState([]);
  /**
   * Modal and Form States
   * --------------------
   * Manages visibility and state of modals and forms
   */
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // ==============================
  // Authentication & User Data
  // ==============================
  const [user, setUser] = useState(null);
  const [patientId, setPatientId] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    Doctorid: "",
    AppointmentDate: "",
    StartTime: "",
    EndTime: "",
    Notes: "",
  });
  const [bookingMessage, setBookingMessage] = useState('');
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [currentPatient, setCurrentPatient] = useState(null);

  /**
   * Fetches and loads the current patient's details
   * @async
   * @function loadCurrentPatient
   * @returns {Promise<void>}
   */
  const loadCurrentPatient = async () => {
    if (!patientId) return;

    try {
      console.log('Loading current patient details for ID:', patientId);
      const patientData = await getPatient(patientId);
      console.log('Current patient data:', patientData);
      setCurrentPatient(patientData);
    } catch (e) {
      console.error('Error loading current patient:', e);
      // Patient might not exist yet, that's okay - set to null so profile section doesn't show
      setCurrentPatient(null);
    }
  };
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  /**
   * Updates the stored user data with a new patient ID
   * @function updateStoredUserPatientId
   * @param {string|number} newPatientId - The new patient ID to store
   */
  const updateStoredUserPatientId = (newPatientId) => {
    try {
      const currentUser = getStoredUser();
      if (currentUser) {
        const updatedUser = {
          ...currentUser,
          patientId: newPatientId,
          allIds: {
            ...currentUser.allIds,
            patientId: newPatientId
          }
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setUser(updatedUser);
        setPatientId(newPatientId);
        console.log('Updated stored user data with new patient ID:', newPatientId);
      }
    } catch (error) {
      console.error('Failed to update stored user data:', error);
    }
  };

  useEffect(() => {
    console.log('PatientDashboard - User data:', user);
    console.log('PatientDashboard - Extracted patient ID:', patientId);
  }, [user, patientId]);

  const formatCurrency = (v) => {
    if (v == null || v === '') return '-';
    const n = Number(v);
    if (Number.isNaN(n)) return v;
    try {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
    } catch {
      return n.toString();
    }
  };

  // ==============================
  // Utility Functions
  // ==============================
  
  /**
   * Formats a numeric value as currency
   * @function formatCurrency
   * @param {number|string} v - The value to format
   * @returns {string} Formatted currency string
   */
  /**
   * Normalizes time strings to HH:mm:ss format
   * @function normTime
   * @param {string} t - Time string to normalize
   * @returns {string} Normalized time string in HH:mm:ss format
   */
  const normTime = (t) => {
    // Validate input is a string and not empty
    if (typeof t !== 'string' || !t.trim()) {
      console.warn('normTime: Invalid time input:', t);
      return '';
    }

    // Check if it's already in HH:mm:ss format (8 characters)
    if (t.length === 8 && /^\d{2}:\d{2}:\d{2}$/.test(t)) {
      return t;
    }

    // Check if it's in HH:mm format (5 characters) and add seconds
    if (t.length === 5 && /^\d{2}:\d{2}$/.test(t)) {
      return `${t}:00`;
    }

    // Check if it's a valid time format
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/;
    if (timeRegex.test(t)) {
      return t.length === 5 ? `${t}:00` : t;
    }

    // If it's not a valid time format, log and return empty
    console.warn('normTime: Invalid time format:', t);
    return '';
  };

  /**
   * Extracts error message from API error responses
   * @function extractError
   * @param {Object} err - Error object from API call
   * @returns {string} Extracted error message
   */
  const extractError = (err) => {
    const d = err?.response?.data;
    if (!d) return err?.message || "Request failed";
    if (typeof d === "string") return d;
    if (d?.title) return d.title;
    if (d?.errors) {
      try {
        const parts = Object.entries(d.errors).flatMap(([k, arr]) =>
          Array.isArray(arr) ? arr.map((x) => `${k}: ${x}`) : []
        );
        if (parts.length) return parts.join("\n");
      } catch {}
    }
    return JSON.stringify(d);
  };

  /**
   * Normalizes doctor data from API to consistent format
   * @function normalizeDoctor
   * @param {Object} d - Raw doctor data from API
   * @returns {Object} Normalized doctor object
   */
  const normalizeDoctor = (d) => {
    let firstName = d.firstname ?? d.Firstname ?? d.FirstName ?? d.firstName ?? d.GivenName ?? '';
    let lastName = d.lastname ?? d.Lastname ?? d.LastName ?? d.lastName ?? d.Surname ?? '';
    const full = d.name ?? d.fullName ?? d.FullName ?? '';
    if (!firstName && full) {
      const parts = String(full).trim().split(/\s+/);
      firstName = parts[0] || '';
      lastName = parts.slice(1).join(' ') || '';
    }
    return {
      id: d.doctorid ?? d.Doctorid ?? d.DoctorId ?? d.id ?? d.doctorId ?? d.doctorID ?? d.ID ?? d.Id ?? d.doctor_id,
      firstName: firstName,
      lastName: lastName,
      name: `${firstName} ${lastName}`.trim() || full || 'Doctor',
      specialization: d.specialization ?? d.Specialization ?? d.speciality ?? '',
      experienceYears: d.yearsofexperience ?? d.Yearsofexperience ?? d.Experience ?? d.experience ?? d.experienceYears ?? null,
      qualification: d.qualification ?? d.Qualification ?? null,
      phone: d.phone ?? d.Phone ?? d.phoneNumber ?? null,
      email: d.email ?? d.Email ?? d.EmailId ?? d.EmailID ?? d.emailId ?? d.EmailAddress ?? d.emailAddress ?? d.contactEmail ?? d.doctorEmail ?? null,
      consultationFee: d.consultationfee ?? d.Consultationfee ?? d.ConsultationFee ?? d.ConsultationFees ?? d.ConsultingFee ?? d['Consultation Fee'] ?? d.consultationFee ?? d.consultation_fee ?? d.fee ?? d.fees ?? d.FeeAmount ?? d.Cost ?? null,
      address: d.address ?? d.Address ?? null,
    };
  };

  /**
   * Normalizes booking data from API to consistent format
   * @function normalizeBooking
   * @param {Object} b - Raw booking data from API
   * @returns {Object} Normalized booking object
   */
  const normalizeBooking = (b) => {
    console.log('Normalizing booking data:', b);
    const normalized = {
      id: b.appointmentid ?? b.Appointmentid ?? b.id ?? b.appointmentId ?? b.appointmentID ?? b.AppointmentID,
      doctorId: b.doctorid ?? b.Doctorid ?? b.doctorId ?? b.DoctorId ?? b.DoctorID,
      patientId: b.patientid ?? b.Patientid ?? b.patientId ?? b.PatientId ?? b.PatientID,
      date: b.appointmentDate ?? b.AppointmentDate ?? b.appointmentdate ?? b.Appointmentdate ?? b.date ?? b.Date,
      startTime: b.startTime ?? b.StartTime ?? b.starttime ?? b.Starttime,
      endTime: b.endTime ?? b.EndTime ?? b.endtime ?? b.Endtime,
      notes: b.notes ?? b.Notes ?? b.note ?? b.Note ?? '',
      status: b.status ?? b.Status ?? 'Pending',
      createdAt: b.createdAt ?? b.CreatedAt ?? b.createdat ?? b.Createdat,
      updatedAt: b.updatedAt ?? b.UpdatedAt ?? b.updatedat ?? b.Updatedat,
    };
    console.log('Normalized booking:', normalized);
    return normalized;
  };

  /**
   * Fetches and loads the list of available doctors
   * @async
   * @function loadDoctors
   * @returns {Promise<void>}
   */
  const loadDoctors = async () => {
    try {
      const data = await getDoctors();
      const list = Array.isArray(data) ? data : (data?.items || []);
      setDoctors(list.map(normalizeDoctor));
    } catch (e) {
      console.error('Error loading doctors:', e);
      setError(e?.response?.data?.message || e.message || 'Failed to load doctors');
    }
  };

  /**
   * Fetches and loads patient data for validation
   * @async
   * @function loadPatients
   * @returns {Promise<void>}
   */
  const loadPatients = async () => {
    try {
      const data = await getPatients();
      const list = Array.isArray(data) ? data : (data?.items || []);
      setPatients(list);
    } catch (e) {
      console.error('Error loading patients:', e);
    }
  };

  // Load patient's appointments
  const loadBookings = async () => {
    if (!patientId) {
      console.warn('No patient ID available, cannot load bookings');
      setBookings([]);
      return;
    }

    try {
      console.log('Loading bookings for patient ID:', patientId);
      const data = await getAppointmentsByPatient(patientId);
      console.log('Bookings API response:', data);
      const list = Array.isArray(data) ? data : [];
      const normalizedBookings = list.map(normalizeBooking);
      console.log('Normalized bookings:', normalizedBookings);
      setBookings(normalizedBookings);
    } catch (e) {
      console.error('Error loading bookings:', e);
      setError('Failed to load appointments. Please try again.');
      setBookings([]);
    }
  };

  // Load all data
  const loadData = async () => {
    try {
      setLoading(true);
      setError('');

      // Load user data from storage
      const storedUser = getStoredUser();
      if (storedUser) {
        setUser(storedUser);
        setPatientId(storedUser.patientId || storedUser.Patientid || storedUser.PatientId || storedUser.patient_id);
      }

      await Promise.all([
        loadDoctors(),
        loadPatients(),
        loadBookings(),
        loadCurrentPatient().catch(e => {
          console.log('Initial patient data load failed, continuing without patient profile');
          return null;
        })
      ]);
    } catch (e) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Handle appointment cancellation
  const handleCancelAppointment = async () => {
    if (!selectedBooking) return;

    try {
      setActionLoading(true);
      await cancelAppointment(selectedBooking.id);
      setSuccessMessage('Appointment cancelled successfully');
      setShowCancelModal(false);
      setSelectedBooking(null);
      await Promise.all([
        loadBookings(),
        loadCurrentPatient().catch(e => {
          console.log('Patient data refresh failed after cancellation');
          return null;
        })
      ]);
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Failed to cancel appointment');
    } finally {
      setActionLoading(false);
    }
  };

  // Handle appointment status update
  const handleUpdateStatus = async (appointmentId, newStatus) => {
    try {
      setActionLoading(true);
      await updateAppointmentStatus(appointmentId, newStatus);
      setSuccessMessage(`Appointment ${newStatus.toLowerCase()} successfully`);
      await Promise.all([
        loadBookings(),
        loadCurrentPatient().catch(e => {
          console.log('Patient data refresh failed after status update');
          return null;
        })
      ]);
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Failed to update appointment');
    } finally {
      setActionLoading(false);
    }
  };

  // Handle booking form submission
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingSubmitting(true);
    setBookingMessage('');

    try {
      // Validate required fields
      if (!bookingForm.Doctorid) {
        setBookingMessage('Please select a doctor from the dropdown list.');
        setBookingSubmitting(false);
        return;
      }
      if (!bookingForm.AppointmentDate || !bookingForm.StartTime || !bookingForm.EndTime) {
        setBookingMessage('Please fill date, start time, and end time.');
        setBookingSubmitting(false);
        return;
      }

      // Validate date is not in the past
      const selectedDate = new Date(bookingForm.AppointmentDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        setBookingMessage('Please select a future date.');
        setBookingSubmitting(false);
        return;
      }

      // Validate time logic
      const normalizedStartTime = normTime(bookingForm.StartTime);
      const normalizedEndTime = normTime(bookingForm.EndTime);

      if (!normalizedStartTime || !normalizedEndTime) {
        setBookingMessage('Please enter valid start and end times.');
        setBookingSubmitting(false);
        return;
      }

      if (normalizedStartTime >= normalizedEndTime) {
        setBookingMessage('End time must be after start time.');
        setBookingSubmitting(false);
        return;
      }

      // Get patient ID (already available from user data)
      if (!patientId) {
        setBookingMessage('Patient ID not found. Please logout and login again.');
        setBookingSubmitting(false);
        return;
      }

      // Validate that the patient exists in the database, create if not
      let validatedPatientId = patientId;
      try {
        console.log('Validating patient ID:', patientId);
        const patientData = await getPatient(patientId);
        console.log('Patient validation successful:', patientData);
      } catch (patientError) {
        console.error('Patient validation failed:', patientError);
        console.log('Patient does not exist, creating patient record...');

        // Create patient record from user data
        try {
          const newPatientPayload = {
            firstname: user?.firstname || user?.firstName || user?.name?.split(' ')[0] || 'Patient',
            lastname: user?.lastname || user?.lastName || user?.name?.split(' ').slice(1).join(' ') || 'User',
            email: user?.email || user?.EmailId || '',
            phone: user?.phone || user?.Phone || '',
            gender: user?.gender || 'Other',
            address: user?.address || '',
          };

          console.log('Creating patient with payload:', newPatientPayload);
          const createdPatient = await createPatient(newPatientPayload);
          console.log('Patient created successfully:', createdPatient);

          // Update the patientId to use the newly created patient
          if (createdPatient?.id || createdPatient?.patientid) {
            validatedPatientId = createdPatient.id || createdPatient.patientid;
            console.log('Using new patient ID for booking:', validatedPatientId);

            // Update the patientId state so it persists for future operations
            setPatientId(validatedPatientId);
          } else {
            setBookingMessage('Patient created but no ID returned. Please contact support.');
            setBookingSubmitting(false);
            return;
          }
        } catch (createError) {
          console.error('Failed to create patient:', createError);
          setBookingMessage('Unable to create patient record. Please contact support.');
          setBookingSubmitting(false);
          return;
        }
      }

      const startTime = normTime(bookingForm.StartTime);
      const endTime = normTime(bookingForm.EndTime);

      // Validate normalized times
      if (!startTime || !endTime) {
        setBookingMessage('Please enter valid start and end times.');
        setBookingSubmitting(false);
        return;
      }

      if (normalizedStartTime >= normalizedEndTime) {
        setBookingMessage('End time must be after start time.');
        setBookingSubmitting(false);
        return;
      }

      const payload = {
        Doctorid: bookingForm.Doctorid,
        Patientid: validatedPatientId,
        AppointmentDate: bookingForm.AppointmentDate,
        StartTime: startTime,
        EndTime: endTime,
        Status: 'Pending',
        Notes: bookingForm.Notes || ''
      };

      console.log('Booking appointment with payload:', payload);
      console.log('Patient ID being used for booking:', validatedPatientId);

      const data = await bookAppointment(payload);
      console.log('Booking API response:', data);
      setSuccessMessage('Appointment booked successfully!');
      setBookingForm({
        Doctorid: "",
        AppointmentDate: "",
        StartTime: "",
        EndTime: "",
        Notes: "",
      });
      setShowBookingModal(false);

      // Refresh bookings and patient data to show the new appointment
      await Promise.all([
        loadBookings(),
        loadCurrentPatient().catch(e => {
          console.log('Patient data refresh failed, continuing with bookings only');
          return null;
        })
      ]);

    } catch (err) {
      console.error('Booking error:', err);
      const errorMessage = extractError(err);
      setBookingMessage(errorMessage);
    } finally {
      setBookingSubmitting(false);
    }
  };

  // Handle booking form changes
  const handleBookingFormChange = (e) => {
    setBookingForm({ ...bookingForm, [e.target.name]: e.target.value });
  };

  // Open booking modal
  const openBookingModal = () => {
    setShowBookingModal(true);
    setBookingMessage('');
  };

  // Get status badge variant
  const getStatusVariant = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'warning';
      case 'scheduled': return 'primary';
      case 'confirmed': return 'success';
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      case 'no-show': return 'secondary';
      default: return 'secondary';
    }
  };

  useEffect(() => {
    loadData();
  }, [patientId]);

  // Clear messages after 5 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  // Get selected doctor for booking form
  const selectedBookingDoctor = useMemo(() => {
    const id = bookingForm.Doctorid;
    const d = doctors.find(
      (x) => (x.doctorid ?? x.Doctorid ?? x.id)?.toString() === (id ?? "").toString()
    );
    if (!d) return null;
    const name = `${d.firstname ?? d.Firstname ?? ""} ${d.lastname ?? d.Lastname ?? ""}`.trim();
    const spec = d.specialization ?? d.Specialization ?? "";
    return { name, spec };
  }, [bookingForm.Doctorid, doctors]);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading dashboard...</p>
      </Container>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      <Container fluid className="py-4">
        {/* Modern Header */}
        <Row className="mb-4">
          <Col>
            <Card className="border-0 shadow-sm bg-gradient-primary text-white">
              <Card.Body className="py-4">
                <Row className="align-items-center">
                  <Col md={8}>
                    <div className="d-flex align-items-center mb-2">
                      <div className="bg-white bg-opacity-25 rounded-circle p-2 me-3">
                        <span className="fs-4">🏥</span>
                      </div>
                      <div>
                        <h1 className="mb-1 fw-bold">Patient Dashboard</h1>
                        <p className="mb-0 opacity-75">Manage your appointments and healthcare needs</p>
                      </div>
                    </div>
                  </Col>
                  <Col md={4} className="text-end">
                    <div className="d-flex gap-2 justify-content-end">
                      
                      <Button
                        variant="outline-light"
                        onClick={handleLogout}
                        className="d-flex align-items-center gap-2"
                      >
                        <span>🚪</span>
                        Logout
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Patient Profile Section */}
        {currentPatient && (
          <Row className="mb-4">
            <Col>
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-0 py-3">
                  <div className="d-flex align-items-center">
                    <span className="fs-4 me-2">👤</span>
                    <div>
                      <h4 className="mb-1 text-primary">My Profile</h4>
                      <p className="mb-0 text-muted small">Your personal information and details</p>
                    </div>
                  </div>
                </Card.Header>
                <Card.Body>
                  <Row className="g-3">
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-primary me-2">👤</span>
                        <div>
                          <strong>Full Name:</strong><br/>
                          <span>{(currentPatient.Firstname || currentPatient.firstName || currentPatient.firstname || 'N/A')} {(currentPatient.Lastname || currentPatient.lastName || currentPatient.lastname || '')}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-success me-2">📞</span>
                        <div>
                          <strong>Phone:</strong><br/>
                          <span>{currentPatient.Phone || currentPatient.phone || currentPatient.phoneNumber || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-info me-2">🏠</span>
                        <div>
                          <strong>Address:</strong><br/>
                          <span>{currentPatient.Address || currentPatient.address || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-warning me-2">⚧️</span>
                        <div>
                          <strong>Gender:</strong><br/>
                          <span>{currentPatient.Gender || currentPatient.gender || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    {currentPatient.Dob && (
                      <Col md={6}>
                        <div className="d-flex align-items-center mb-3">
                          <span className="text-secondary me-2">📅</span>
                          <div>
                            <strong>Date of Birth:</strong><br/>
                            <span>{new Date(currentPatient.Dob).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}</span>
                          </div>
                        </div>
                      </Col>
                    )}
                    {currentPatient.BloodGroup && (
                      <Col md={6}>
                        <div className="d-flex align-items-center mb-3">
                          <span className="text-danger me-2">🩸</span>
                          <div>
                            <strong>Blood Group:</strong><br/>
                            <Badge bg="light" text="dark">{currentPatient.BloodGroup}</Badge>
                          </div>
                        </div>
                      </Col>
                    )}
                    {currentPatient.EmergencyContact && (
                      <Col md={6}>
                        <div className="d-flex align-items-center mb-3">
                          <span className="text-warning me-2">🚨</span>
                          <div>
                            <strong>Emergency Contact:</strong><br/>
                            <span>{currentPatient.EmergencyContact}</span>
                          </div>
                        </div>
                      </Col>
                    )}
                  </Row>
                  <div className="mt-3 pt-3 border-top">
                    <div className="d-flex align-items-center">
                      <span className="text-muted me-2">🆔</span>
                      <div>
                        <strong>Patient ID:</strong> {currentPatient.Patientid || currentPatient.patientid || currentPatient.id || 'N/A'}
                      </div>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        {/* My Appointments Section */}
        <Row className="mb-4">
          <Col>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-0 py-3">
                  <div className="d-flex align-items-center">
                    <span className="fs-4 me-2">📅</span>
                    <div>
                      <h4 className="mb-1 text-primary">My Appointments</h4>
                      <p className="mb-0 text-muted small">Manage your scheduled appointments</p>
                    </div>
                    <div className="ms-auto">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={loadBookings}
                        disabled={loading}
                        className="d-flex align-items-center"
                      >
                        <i className="fas fa-sync-alt me-1"></i>
                        {loading ? 'Refreshing...' : 'Refresh'}
                      </Button>
                    </div>
                  </div>
              </Card.Header>
              <Card.Body className="p-0">
                {bookings.length > 0 ? (
                  <Row className="g-3 p-3">
                    {bookings.map((booking, index) => {
                      const doctor = doctors.find(d => d.id?.toString() === booking.doctorId?.toString());
                      return (
                        <Col lg={6} key={booking.id ?? index}>
                          <Card className="h-100">
                            <Card.Body className="p-3">
                              <div className="d-flex justify-content-between align-items-start mb-3">
                                <div className="flex-grow-1">
                                  <div className="d-flex align-items-center gap-2 mb-2">
                                    <Badge className={`bg-${getStatusVariant(booking.status)}`}>
                                      {booking.status}
                                    </Badge>
                                    <small className="text-muted">
                                      ID: #{booking.id}
                                    </small>
                                  </div>
                                  <h6 className="mb-1">
                                    {booking.date ? new Date(booking.date).toLocaleDateString('en-US', {
                                      weekday: 'long',
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric'
                                    }) : 'Date not set'}
                                  </h6>
                                  <p className="mb-2 text-muted">
                                    {booking.startTime && booking.endTime
                                      ? `${booking.startTime} - ${booking.endTime}`
                                      : 'Time not set'
                                    }
                                  </p>
                                </div>
                              </div>

                              <div className="appointment-details mb-3">
                                <div className="d-flex align-items-center gap-2 mb-2">
                                  <span className="text-primary">👨‍⚕️</span>
                                  <span className="fw-medium">{doctor?.name || `Doctor ID: ${booking.doctorId}`}</span>
                                </div>
                                {doctor?.specialization && (
                                  <div className="d-flex align-items-center gap-2 mb-2">
                                    <span className="text-info">🏥</span>
                                    <Badge bg="light" text="dark" className="small">
                                      {doctor.specialization}
                                    </Badge>
                                  </div>
                                )}
                                {booking.notes && (
                                  <div className="d-flex align-items-start gap-2">
                                    <span className="text-warning">📝</span>
                                    <small className="text-muted">{booking.notes}</small>
                                  </div>
                                )}
                              </div>

                              <div className="d-flex gap-2">
                                {(booking.status?.toLowerCase() === 'pending' || booking.status?.toLowerCase() === 'scheduled') && (
                                  <>
                                    <Button
                                      variant="outline-success"
                                      size="sm"
                                      onClick={() => handleUpdateStatus(booking.id, 'Confirmed')}
                                      disabled={actionLoading}
                                      className="flex-fill"
                                    >
                                      ✅ Complete
                                    </Button>
                                    <Button
                                      variant="outline-danger"
                                      size="sm"
                                      onClick={() => {
                                        setSelectedBooking(booking);
                                        setShowCancelModal(true);
                                      }}
                                      disabled={actionLoading}
                                      className="flex-fill"
                                    >
                                      ❌ Cancel
                                    </Button>
                                  </>
                                )}
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      );
                    })}
                  </Row>
                ) : (
                  <div className="text-center py-5">
                    <div className="mb-3">
                      <span className="fs-1 text-muted">📅</span>
                    </div>
                    <p className="text-muted mb-3">Book your  appointment to get started</p>
                    <Button
                      variant="primary"
                      onClick={openBookingModal}
                    >
                      <span className="me-2">📅</span>
                      Book Your  Appointment
                    </Button>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
        {successMessage && <Alert variant="success" className="mb-4">{successMessage}</Alert>}

        {!patientId && (
          <Alert variant="warning" className="mb-4">
            <Alert.Heading>Patient ID Not Found</Alert.Heading>
            <p>Unable to load your appointments because patient ID could not be extracted from your login session.</p>
            <p><strong>Available user fields:</strong> {user ? Object.keys(user).join(', ') : 'No user data'}</p>
            <hr />
            <div className="d-flex gap-2">
              <Button variant="outline-warning" href="/login">Re-login</Button>
              <Button variant="outline-secondary" onClick={() => window.location.reload()}>Refresh Page</Button>
            </div>
          </Alert>
        )}

        {/* User Profile Section - Show when patient data doesn't exist */}
        {user && !currentPatient && (
          <Row className="mb-4">
            <Col>
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-0 py-3">
                  <div className="d-flex align-items-center">
                    <span className="fs-4 me-2">👤</span>
                    <div>
                      <h4 className="mb-1 text-primary">My Profile</h4>
                      <p className="mb-0 text-muted small">Your personal information and account details</p>
                    </div>
                  </div>
                </Card.Header>
                <Card.Body>
                  <Row className="g-3">
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-primary me-2">👤</span>
                        <div>
                          <strong>Full Name:</strong><br/>
                          <span>{user?.fullname || user?.Fullname || user?.name || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-success me-2">📧</span>
                        <div>
                          <strong>Email:</strong><br/>
                          <span>{user?.email || user?.Email || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-info me-2">📞</span>
                        <div>
                          <strong>Phone:</strong><br/>
                          <span>{user?.phonenumber || user?.Phonenumber || user?.phone || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-warning me-2">⚧️</span>
                        <div>
                          <strong>Gender:</strong><br/>
                          <span>{user?.gender || user?.Gender || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    {(user?.dateofbirth || user?.Dateofbirth) && (
                      <Col md={6}>
                        <div className="d-flex align-items-center mb-3">
                          <span className="text-secondary me-2">📅</span>
                          <div>
                            <strong>Date of Birth:</strong><br/>
                            <span>{new Date(user.dateofbirth || user.Dateofbirth).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}</span>
                          </div>
                        </div>
                      </Col>
                    )}
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-info me-2">🏠</span>
                        <div>
                          <strong>Address:</strong><br/>
                          <span>{user?.address || user?.Address || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-secondary me-2">👤</span>
                        <div>
                          <strong>Username:</strong><br/>
                          <span>{user?.username || user?.Username || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-primary me-2">🏷️</span>
                        <div>
                          <strong>Role:</strong><br/>
                          <Badge bg="primary">{user?.role || user?.Role || 'N/A'}</Badge>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-success me-2">📅</span>
                        <div>
                          <strong>Member Since:</strong><br/>
                          <span>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          }) : 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-muted me-2">🆔</span>
                        <div>
                          <strong>Patient ID:</strong><br/>
                          <span>{user?.patientId || user?.Patientid || user?.PatientId || user?.patient_id || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-muted me-2">🆔</span>
                        <div>
                          <strong>User ID:</strong><br/>
                          <span>{user?.userid || user?.Userid || user?.id || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-success me-2">✅</span>
                        <div>
                          <strong>Status:</strong><br/>
                          <Badge bg={user?.isactive ? "success" : "danger"}>
                            {user?.isactive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </div>
                    </Col>
                  </Row>

                  {/* Account Status */}
                  <div className="mt-4 pt-3 border-top">
                    <Row>
                      <Col md={6}>
                        <div className="d-flex align-items-center">
                          <span className="text-muted me-2">📊</span>
                          <div>
                            <strong>Account Created:</strong><br/>
                            <small className="text-muted">
                              {user?.createdAt ? new Date(user.createdAt).toLocaleString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              }) : 'N/A'}
                            </small>
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="d-flex align-items-center">
                          <span className="text-muted me-2">🔄</span>
                          <div>
                            <strong>Last Updated:</strong><br/>
                            <small className="text-muted">
                              {user?.updatedAt ? new Date(user.updatedAt).toLocaleString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              }) : 'N/A'}
                            </small>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        {/* Patient Profile Section - Show when patient data exists */}
        {currentPatient && (
          <Row className="mb-4">
            <Col>
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-0 py-3">
                  <div className="d-flex align-items-center">
                    <span className="fs-4 me-2">👤</span>
                    <div>
                      <h4 className="mb-1 text-primary">My Profile</h4>
                      <p className="mb-0 text-muted small">Your personal information and details</p>
                    </div>
                  </div>
                </Card.Header>
                <Card.Body>
                  <Row className="g-3">
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-primary me-2">👤</span>
                        <div>
                          <strong>Full Name:</strong><br/>
                          <span>{currentPatient.Fullname || currentPatient.fullname || currentPatient.name || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-success me-2">📧</span>
                        <div>
                          <strong>Email:</strong><br/>
                          <span>{currentPatient.Email || currentPatient.email || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-info me-2">📞</span>
                        <div>
                          <strong>Phone:</strong><br/>
                          <span>{currentPatient.Phonenumber || currentPatient.phonenumber || currentPatient.phone || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-warning me-2">⚧️</span>
                        <div>
                          <strong>Gender:</strong><br/>
                          <span>{currentPatient.Gender || currentPatient.gender || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    {(currentPatient.Dateofbirth || currentPatient.dateofbirth) && (
                      <Col md={6}>
                        <div className="d-flex align-items-center mb-3">
                          <span className="text-secondary me-2">📅</span>
                          <div>
                            <strong>Date of Birth:</strong><br/>
                            <span>{new Date(currentPatient.Dateofbirth || currentPatient.dateofbirth).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}</span>
                          </div>
                        </div>
                      </Col>
                    )}
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-info me-2">🏠</span>
                        <div>
                          <strong>Address:</strong><br/>
                          <span>{currentPatient.Address || currentPatient.address || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-secondary me-2">👤</span>
                        <div>
                          <strong>Username:</strong><br/>
                          <span>{currentPatient.Username || currentPatient.username || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-primary me-2">🏷️</span>
                        <div>
                          <strong>Role:</strong><br/>
                          <Badge bg="primary">{currentPatient.Role || currentPatient.role || 'N/A'}</Badge>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-success me-2">📅</span>
                        <div>
                          <strong>Member Since:</strong><br/>
                          <span>{currentPatient.CreatedAt ? new Date(currentPatient.CreatedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          }) : 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-muted me-2">🆔</span>
                        <div>
                          <strong>Patient ID:</strong><br/>
                          <span>{currentPatient.Patientid || currentPatient.patientid || currentPatient.patientId || currentPatient.id || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-muted me-2">🆔</span>
                        <div>
                          <strong>User ID:</strong><br/>
                          <span>{currentPatient.Userid || currentPatient.userid || currentPatient.id || 'N/A'}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-3">
                        <span className="text-success me-2">✅</span>
                        <div>
                          <strong>Status:</strong><br/>
                          <Badge bg={currentPatient.Isactive ? "success" : "danger"}>
                            {currentPatient.Isactive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </div>
                    </Col>
                  </Row>

                  {/* Account Status */}
                  <div className="mt-4 pt-3 border-top">
                    <Row>
                      <Col md={6}>
                        <div className="d-flex align-items-center">
                          <span className="text-muted me-2">📊</span>
                          <div>
                            <strong>Account Created:</strong><br/>
                            <small className="text-muted">
                              {currentPatient.CreatedAt ? new Date(currentPatient.CreatedAt).toLocaleString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              }) : 'N/A'}
                            </small>
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="d-flex align-items-center">
                          <span className="text-muted me-2">🔄</span>
                          <div>
                            <strong>Last Updated:</strong><br/>
                            <small className="text-muted">
                              {currentPatient.UpdatedAt ? new Date(currentPatient.UpdatedAt).toLocaleString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              }) : 'N/A'}
                            </small>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        {/* Available Doctors Section */}
        <Row className="mb-4">
          <Col>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-0 py-3">
                <div className="d-flex align-items-center">
                  <span className="fs-4 me-2">👨‍⚕️</span>
                  <div>
                    <h4 className="mb-1 text-success">Available Doctors</h4>
                    <p className="mb-0 text-muted small">Choose from our qualified healthcare professionals</p>
                  </div>
                </div>
              </Card.Header>
              <Card.Body className="p-3">
                {doctors.length > 0 ? (
                  <Row className="g-4">
                    {doctors.map((doctor, idx) => (
                      <Col lg={6} xl={4} key={doctor.id ?? idx}>
                        <Card className="doctor-card h-100">
                          <div className="doctor-card-header">
                            <div className="doctor-avatar">
                              👨‍⚕️
                            </div>
                            <h6 className="mb-1 fw-bold">{doctor.name}</h6>
                            {doctor.specialization && (
                              <Badge bg="light" text="dark" className="opacity-75">
                                {doctor.specialization}
                              </Badge>
                            )}
                          </div>
                          <Card.Body className="p-3">
                            <div className="doctor-details mb-3">
                              <div className="d-flex align-items-center gap-2 mb-2">
                                <span className="text-muted small">🆔</span>
                                <small className="text-muted">ID: {doctor.id}</small>
                              </div>
                              <div className="d-flex align-items-center gap-2 mb-2">
                                <span className="text-warning">⭐</span>
                                <small className="text-muted">
                                  {doctor.experienceYears ? `${doctor.experienceYears} years exp.` : 'Experience: N/A'}
                                </small>
                              </div>
                              <div className="d-flex align-items-center gap-2 mb-2">
                                <span className="text-info">🎓</span>
                                <small className="text-muted">
                                  {doctor.qualification || 'Qualification: N/A'}
                                </small>
                              </div>
                              <div className="d-flex align-items-center gap-2 mb-2">
                                <span className="text-success">💰</span>
                                <span className="fw-medium text-success">
                                  {formatCurrency(doctor.consultationFee)}
                                </span>
                              </div>
                              <div className="d-flex align-items-center gap-2">
                                <span className="text-primary">📞</span>
                                <small className="text-muted">{doctor.phone || 'Phone: N/A'}</small>
                              </div>
                            </div>
                          </Card.Body>
                          <Card.Footer className="bg-transparent p-3 pt-0">
                            <div className="d-flex gap-2">
                              <Button
                                variant="success"
                                size="sm"
                                href={`/book?doctorId=${encodeURIComponent(doctor.id)}`}
                                className="flex-fill btn-modern"
                              >
                                📅 Book Now
                              </Button>
                            </div>
                          </Card.Footer>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <div className="text-center py-5">
                    <div className="mb-3">
                      <span className="fs-1 text-muted">👨‍⚕️</span>
                    </div>
                    <h5 className="text-muted mb-2">No doctors available</h5>
                    <p className="text-muted">Check back later for available healthcare professionals</p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

      {/* Cancel Appointment Modal */}
      <Modal show={showCancelModal} onHide={() => setShowCancelModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Cancel Appointment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to cancel this appointment?</p>
          {selectedBooking && (
            <div className="bg-light p-3 rounded">
              <strong>Appointment Details:</strong><br/>
              Date: {selectedBooking.date ? new Date(selectedBooking.date).toLocaleDateString() : 'N/A'}<br/>
              Time: {selectedBooking.startTime && selectedBooking.endTime ? `${selectedBooking.startTime} - ${selectedBooking.endTime}` : 'N/A'}<br/>
              Doctor: {doctors.find(d => d.id?.toString() === selectedBooking.doctorId?.toString())?.name || `Doctor ID: ${selectedBooking.doctorId}`}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCancelModal(false)}>
            Keep Appointment
          </Button>
          <Button
            variant="danger"
            onClick={handleCancelAppointment}
            disabled={actionLoading}
          >
            {actionLoading ? 'Cancelling...' : 'Cancel Appointment'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Booking Modal */}
      <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)} size="lg" centered>
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title className="d-flex align-items-center gap-2">
            <span>📅</span>
            Book New Appointment
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleBookingSubmit}>
          <Modal.Body className="p-4">
            {bookingMessage && (
              <Alert variant={bookingMessage.includes('successfully') ? 'success' : 'danger'} className="mb-3">
                {bookingMessage}
              </Alert>
            )}

            {selectedBookingDoctor && (
              <Alert variant="info" className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <strong>Selected Doctor:</strong> {selectedBookingDoctor.name}{" "}
                  {selectedBookingDoctor.spec && <span className="text-muted">({selectedBookingDoctor.spec})</span>}
                  <br />
                  <small className="text-muted">
                    ID: {bookingForm.Doctorid} • Ready to book your appointment
                  </small>
                </div>
                <Button
                  variant="outline-info"
                  size="sm"
                  onClick={() => setBookingForm({...bookingForm, Doctorid: ''})}
                  className="ms-2"
                >
                  Change
                </Button>
              </Alert>
            )}

            <Row className="g-3">
              <Col md={6}>
                <Form.Group controlId="book-doctor">
                  <Form.Label className="fw-medium">👨‍⚕️ Select Doctor *</Form.Label>
                  <Form.Select
                    name="Doctorid"
                    value={bookingForm.Doctorid}
                    onChange={handleBookingFormChange}
                    required
                    className="form-select-lg"
                  >
                    <option value="">Choose a doctor...</option>
                    {doctors.map((d, idx) => {
                      const id = d.doctorid ?? d.Doctorid ?? d.id;
                      const firstName = d.firstname ?? d.Firstname ?? d.firstName ?? '';
                      const lastName = d.lastname ?? d.Lastname ?? d.lastName ?? '';
                      const name = `${firstName} ${lastName}`.trim() || 'Doctor';

                      return (
                        <option key={id ?? idx} value={id}>
                          {name} (ID: {id})
                        </option>
                      );
                    })}
                  </Form.Select>
                  <Form.Text className="text-muted">
                    💡 Select a doctor by name and ID
                  </Form.Text>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="book-date">
                  <Form.Label className="fw-medium">📅 Appointment Date *</Form.Label>
                  <Form.Control
                    type="date"
                    name="AppointmentDate"
                    value={bookingForm.AppointmentDate}
                    onChange={handleBookingFormChange}
                    required
                    className="form-control-lg"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="book-start">
                  <Form.Label className="fw-medium">🕐 Start Time *</Form.Label>
                  <Form.Control
                    type="time"
                    name="StartTime"
                    value={bookingForm.StartTime}
                    onChange={handleBookingFormChange}
                    required
                  className="form-control-lg"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="book-end">
                  <Form.Label className="fw-medium">🕐 End Time *</Form.Label>
                  <Form.Control
                    type="time"
                    name="EndTime"
                    value={bookingForm.EndTime}
                    onChange={handleBookingFormChange}
                    required
                    className="form-control-lg"
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group controlId="book-notes">
                  <Form.Label className="fw-medium">📝 Notes (Optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="Notes"
                    value={bookingForm.Notes}
                    onChange={handleBookingFormChange}
                    placeholder="Add any additional information or special requirements..."
                    className="form-control-lg"
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer className="bg-light">
            <Button
              variant="outline-secondary"
              onClick={() => setShowBookingModal(false)}
              className="btn-modern"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={bookingSubmitting}
              className="btn-modern"
            >
              {bookingSubmitting ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Booking...
                </>
              ) : (
                <>
                  <span className="me-2">📅</span>
                  Book Appointment
                </>
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
    </div>
  );
}
