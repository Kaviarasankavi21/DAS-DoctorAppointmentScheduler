/**
 * @file MyAppointments.jsx
 * @description Patient's appointment management interface for viewing, searching, and managing appointments.
 * Provides functionality to view appointment history, search for specific appointments,
 * filter by status, sort results, and manage appointment status.
 * 
 * @author Kaviarasan K (Developer, Bosco Soft Tech)
 * @created 20-Oct-2025
 * @lastModified 28-Oct-2025
 * 
 * @features
 * - Patient-specific appointment listing using /api/Appointment/patient/{patientId}
 * - Advanced search by appointment ID
 * - Status filtering and multi-column sorting
 * - Appointment management (cancel, update status)
 * - Responsive table layout with loading states
 * - Error handling and user feedback
 */

import React, { useEffect, useState, useMemo } from 'react';
import { Container, Row, Col, Card, Table, Button, Spinner, Alert, Badge, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getAppointments, getAppointmentsByPatient, bookAppointment, cancelAppointment, updateAppointmentStatus } from '../services/appointmentsService';
import { getDoctors } from '../services/doctorsService';
import { getStoredUser, logout } from '../services/authService';
import { getPatients, getPatient, createPatient } from '../services/patientsService';

/**
 * MyAppointments Component
 * 
 * @description
 * Main component for managing a patient's appointments. Handles loading, displaying,
 * and managing appointment data with filtering, sorting, and search capabilities.
 * 
 * @returns {JSX.Element} The appointments management interface
 */
export default function MyAppointments() {
  const navigate = useNavigate();
  
  /** @type {[Array, Function]} List of all appointments */
  const [appointments, setAppointments] = useState([]);
  
  /** @type {[Array, Function]} List of doctors for reference */
  const [doctors, setDoctors] = useState([]);
  
  /** @type {[boolean, Function]} Loading state indicator */
  const [loading, setLoading] = useState(true);
  
  /** @type {[string, Function]} Error message state */
  const [error, setError] = useState('');
  
  /** @type {[string, Function]} Success message state */
  const [successMessage, setSuccessMessage] = useState('');

  // Search functionality states
  /** @type {[string, Function]} Current search term for appointment ID */
  const [searchAppointmentId, setSearchAppointmentId] = useState('');
  
  /** @type {[Object|null, Function]} Currently searched appointment */
  const [searchedAppointment, setSearchedAppointment] = useState(null);
  
  /** @type {[boolean, Function]} Flag to show search results */
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Filter and sort states
  /** @type {[string, Function]} Current status filter ('all', 'pending', 'confirmed', etc.) */
  const [statusFilter, setStatusFilter] = useState('all');
  
  /** @type {[string, Function]} Field to sort by ('date', 'status', etc.) */
  const [sortBy, setSortBy] = useState('date');
  
  /** @type {[string, Function]} Sort order ('asc' or 'desc') */
  const [sortOrder, setSortOrder] = useState('desc');

  // Modal states
  /** @type {[boolean, Function]} Cancel modal visibility */
  const [showCancelModal, setShowCancelModal] = useState(false);
  
  /** @type {[Object|null, Function]} Currently selected appointment for actions */
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  
  /** @type {[boolean, Function]} Loading state for actions */
  const [actionLoading, setActionLoading] = useState(false);

  const user = getStoredUser();
  const patientId = user?.patientId ?? user?.Patientid ?? user?.PatientId ?? user?.patient_id ?? user?.userid ?? user?.Userid ?? user?.UserId ?? user?.userId ?? user?.user_id ?? user?.id ?? user?.Id ?? user?.ID ?? null;

  console.log('MyAppointments - User data:', user);
  console.log('MyAppointments - Extracted patient ID:', patientId);

  /**
   * Formats a numeric value as currency
   * @param {number|string} v - The value to format
   * @returns {string} Formatted currency string or '-' for invalid values
   */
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

  /**
   * Normalizes appointment data from API to a consistent format
   * @param {Object} a - Raw appointment data from API
   * @returns {Object|null} Normalized appointment object or null if invalid
   */
  const normalizeAppointment = (a) => {
    try {
      if (!a || typeof a !== 'object') {
        console.warn('Invalid appointment data:', a);
        return null;
      }

      console.log('Normalizing appointment data:', a);
      const normalized = {
        id: a.appointmentid ?? a.Appointmentid ?? a.id ?? a.appointmentId ?? a.appointmentID ?? a.AppointmentID,
        doctorId: a.doctorid ?? a.Doctorid ?? a.doctorId ?? a.DoctorId ?? a.DoctorID,
        patientId: a.patientid ?? a.Patientid ?? a.patientId ?? a.PatientId ?? a.PatientID,
        appointmentDate: a.appointmentDate ?? a.AppointmentDate,
        startTime: a.startTime ?? a.StartTime,
        endTime: a.endTime ?? a.EndTime,
        status: a.status ?? a.Status ?? 'Unknown',
        notes: a.notes ?? a.Notes ?? '',
        createdAt: a.createdAt ?? a.CreatedAt,
        updatedAt: a.updatedAt ?? a.UpdatedAt,
      };

      // Validate required fields
      if (!normalized.id || !normalized.doctorId || !normalized.patientId) {
        console.warn('Appointment missing required fields:', normalized);
        return null;
      }

      console.log('Normalized appointment:', normalized);
      return normalized;
    } catch (error) {
      console.error('Error normalizing appointment:', error, a);
      return null;
    }
  };

  /**
   * Normalizes doctor data from API to a consistent format
   * @param {Object} d - Raw doctor data from API
   * @returns {Object} Normalized doctor object with consistent property names
   */
  const normalizeDoctor = (d) => {
    try {
      if (!d || typeof d !== 'object') {
        console.warn('Invalid doctor data:', d);
        return null;
      }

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
    } catch (error) {
      console.error('Error normalizing doctor:', error, d);
      return null;
    }
  };

  /**
   * Loads appointments and doctor data from the API
   * Handles data normalization and error states
   * @async
   */
  const loadData = async () => {
    try {
      setLoading(true);
      setError('');

      // Load doctors for name resolution
      const doctorsData = await getDoctors();
      const doctorsList = Array.isArray(doctorsData) ? doctorsData : (doctorsData?.items || []);
      const validDoctors = doctorsList.filter(doctor => doctor && typeof doctor === 'object');
      const normalizedDoctors = validDoctors.map(normalizeDoctor).filter(Boolean);
      setDoctors(normalizedDoctors);

      // Load patient appointments
      if (patientId) {
        console.log('MyAppointments - Loading appointments for patient ID:', patientId);
        const appointmentsData = await getAppointmentsByPatient(patientId);
        const appointmentsList = Array.isArray(appointmentsData) ? appointmentsData : [];

        // Filter out any invalid appointments
        const validAppointments = appointmentsList.filter(appointment =>
          appointment &&
          typeof appointment === 'object' &&
          (appointment.appointmentid || appointment.id)
        );

        const normalizedAppointments = validAppointments.map(normalizeAppointment).filter(Boolean);
        console.log('MyAppointments - Loaded and normalized appointments:', normalizedAppointments.length);
        setAppointments(normalizedAppointments);
      } else {
        console.warn('MyAppointments - No patient ID available');
        setAppointments([]);
      }
    } catch (e) {
      console.error('Error loading data:', e);
      setError('Failed to load appointments. Please try again.');
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Memoized filtered and sorted list of appointments
   * @type {Array}
   */
  const filteredAndSortedAppointments = useMemo(() => {
    let filtered = appointments;

    // If search is active, show only the searched appointment
    if (showSearchResults && searchedAppointment) {
      return [searchedAppointment];
    }

    // If search is active but no appointment found, return empty array
    if (showSearchResults && !searchedAppointment) {
      return [];
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(appointment =>
        appointment.status?.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case 'date':
          aValue = new Date(a.appointmentDate || 0);
          bValue = new Date(b.appointmentDate || 0);
          break;
        case 'status':
          aValue = a.status?.toLowerCase() || '';
          bValue = b.status?.toLowerCase() || '';
          break;
        case 'doctor':
          const aDoctor = doctors.find(d => d.id?.toString() === a.doctorId?.toString());
          const bDoctor = doctors.find(d => d.id?.toString() === b.doctorId?.toString());
          aValue = aDoctor?.name?.toLowerCase() || '';
          bValue = bDoctor?.name?.toLowerCase() || '';
          break;
        default:
          return 0;
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [appointments, statusFilter, sortBy, sortOrder, doctors, showSearchResults, searchedAppointment]);

  // Handle appointment cancellation
  const handleCancelAppointment = async () => {
    if (!selectedAppointment) return;

    try {
      setActionLoading(true);
      await cancelAppointment(selectedAppointment.id);
      setSuccessMessage('Appointment cancelled successfully');
      setShowCancelModal(false);
      setSelectedAppointment(null);
      await loadData(); // Refresh appointments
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
      await loadData(); // Refresh appointments
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Failed to update appointment');
    } finally {
      setActionLoading(false);
    }
  };

  // Get status badge text
  const getStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'Pending';
      case 'scheduled': return 'Scheduled';
      case 'confirmed': return 'Confirmed';
      case 'completed': return 'Completed';
      case 'cancelled': return 'Cancelled';
      case 'no-show': return 'No Show';
      default: return status || 'Unknown';
    }
  };

  // Search appointment by ID or Patient ID
  const searchAppointmentById = () => {
    if (!searchAppointmentId.trim()) {
      setSearchedAppointment(null);
      setShowSearchResults(false);
      return;
    }

    const searchTerm = searchAppointmentId.trim();

    // First try to find by appointment ID (exact match)
    let foundAppointment = appointments.find(appointment =>
      appointment.id?.toString() === searchTerm
    );

    // If not found by appointment ID, try to find by patient ID
    if (!foundAppointment) {
      foundAppointment = appointments.find(appointment =>
        appointment.patientId?.toString() === searchTerm
      );
    }

    setSearchedAppointment(foundAppointment || null);
    setShowSearchResults(true);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchAppointmentId(e.target.value);
    if (!e.target.value.trim()) {
      setSearchedAppointment(null);
      setShowSearchResults(false);
    }
  };

  // Handle Enter key in search input
  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchAppointmentById();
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

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading your appointments...</p>
      </Container>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      <Container fluid className="py-4">
        {/* Header */}
        <Row className="mb-4">
          <Col>
            <Card className="border-0 shadow-sm bg-gradient-primary text-white">
              <Card.Body className="py-4">
                <Row className="align-items-center">
                  <Col md={8}>
                    <div className="d-flex align-items-center mb-2">
                      <div className="bg-white bg-opacity-25 rounded-circle p-2 me-3">
                        <span className="fs-4">📅</span>
                      </div>
                      <div>
                        <h1 className="mb-1 fw-bold">My Appointments</h1>
                        <p className="mb-0 opacity-75">View and manage patient appointments by ID</p>
                        <small className="text-light opacity-75">Using patient-specific API endpoint</small>
                      </div>
                    </div>
                  </Col>
                  <Col md={4} className="text-end">
                    <div className="d-flex gap-2 justify-content-end">
                      
                      <Button
                        variant="light"
                        size="sm"
                        onClick={() => {
                          // For now, navigate to patient dashboard where booking modal is available
                          // In future, could open booking modal directly from this page
                          navigate('/patient');
                        }}
                        className="d-flex align-items-center gap-2"
                      >
                        <span>📅</span>
                        Book New
                      </Button>
                      <Button
                        variant="outline-light"
                        onClick={() => {
                          logout();
                          navigate('/login');
                        }}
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

        {/* Alerts */}
        {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
        {successMessage && <Alert variant="success" className="mb-4">{successMessage}</Alert>}

        {/* No Patient ID Alert */}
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

        
        

        {/* Appointments Display */}
        {patientId ? (
          <Row className="mb-4">
            <Col>
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-0 py-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="fs-4 me-2">📋</span>
                      <div>
                        <h4 className="mb-1 text-primary">Patient Appointments</h4>
                        <p className="mb-0 text-muted small">
                          {showSearchResults
                            ? (searchedAppointment
                                ? `Showing appointment #${searchedAppointment.id} for Patient ${searchedAppointment.patientId}`
                                : `No appointment found for "${searchAppointmentId}"`)
                            : `${filteredAndSortedAppointments.length} appointment(s)${statusFilter !== 'all' ? ` with status "${getStatusText(statusFilter)}"` : ''}`
                          }
                        </p>
                      </div>
                    </div>
                    <Badge bg="primary" className="fs-6 px-3 py-2">
                      {filteredAndSortedAppointments.length} Appointments
                    </Badge>
                  </div>
                </Card.Header>
                <Card.Body className="p-0">
                  {filteredAndSortedAppointments.length > 0 ? (
                    <div className="table-responsive">
                      <div className="table-caption text-center mb-3">
                        <small className="text-muted">
                          Appointments for Patient ID: <Badge bg="info">{patientId}</Badge>
                          {statusFilter !== 'all' && ` | Filtered by: ${getStatusText(statusFilter)}`}
                        </small>
                      </div>
                      <Table hover className="mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Appointment ID</th>
                            <th>Patient ID</th>
                            <th>Doctor</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                            <th>Notes</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredAndSortedAppointments.map((appointment, index) => {
                            const doctor = doctors.find(d => d.id?.toString() === appointment.doctorId?.toString());
                            return (
                              <tr key={appointment.id ?? index}>
                                <td>
                                  <Badge bg="secondary">#{appointment.id}</Badge>
                                </td>
                                <td>
                                  <Badge bg="info">{appointment.patientId}</Badge>
                                </td>
                                <td>
                                  <div>
                                    <strong>{doctor?.name || `Doctor ${appointment.doctorId}`}</strong>
                                    {doctor?.specialization && (
                                      <div>
                                        <small className="text-muted">
                                          <span className="text-info">🏥</span> {doctor.specialization}
                                        </small>
                                      </div>
                                    )}
                                    {doctor?.consultationFee && (
                                      <div>
                                        <small className="text-success">
                                          <span className="text-success">💰</span> {formatCurrency(doctor.consultationFee)}
                                        </small>
                                      </div>
                                    )}
                                  </div>
                                </td>
                                <td>
                                  <div>
                                    <strong>
                                      {appointment.appointmentDate ? new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                                        weekday: 'short',
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                      }) : 'Not set'}
                                    </strong>
                                  </div>
                                </td>
                                <td>
                                  {appointment.startTime && appointment.endTime
                                    ? `${appointment.startTime} - ${appointment.endTime}`
                                    : <span className="text-muted">Not set</span>
                                  }
                                </td>
                                <td>
                                  <Badge className={`bg-${getStatusVariant(appointment.status)}`}>
                                    {getStatusText(appointment.status)}
                                  </Badge>
                                </td>
                                <td>
                                  {appointment.notes ? (
                                    <small className="text-muted">{appointment.notes}</small>
                                  ) : (
                                    <span className="text-muted">-</span>
                                  )}
                                </td>
                                <td>
                                  <div className="d-flex gap-1 flex-wrap">
                                    {(appointment.status?.toLowerCase() === 'pending' || appointment.status?.toLowerCase() === 'scheduled') && (
                                      <>
                                        <Button
                                          variant="outline-success"
                                          size="sm"
                                          onClick={() => handleUpdateStatus(appointment.id, 'Confirmed')}
                                          disabled={actionLoading}
                                        >
                                          ✅ Complete
                                        </Button>
                                        <Button
                                          variant="outline-danger"
                                          size="sm"
                                          onClick={() => {
                                            setSelectedAppointment(appointment);
                                            setShowCancelModal(true);
                                          }}
                                          disabled={actionLoading}
                                        >
                                          ❌ Cancel
                                        </Button>
                                      </>
                                    )}
                                    {appointment.status?.toLowerCase() === 'confirmed' && (
                                      <Button
                                        variant="outline-info"
                                        size="sm"
                                        onClick={() => handleUpdateStatus(appointment.id, 'Completed')}
                                        disabled={actionLoading}
                                      >
                                        ✅ Mark Complete
                                      </Button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </Table>
                    </div>
                  ) : (
                    <div className="text-center py-5">
                      <div className="mb-3">
                        <span className="fs-1 text-muted">
                          {showSearchResults ? '🔍' : '📅'}
                        </span>
                      </div>
                      <h5 className="text-muted mb-2">
                        {showSearchResults
                          ? (searchedAppointment ? 'Appointment Found' : 'No Appointment Found')
                          : (statusFilter === 'all' ? 'No appointments found' : `No ${getStatusText(statusFilter).toLowerCase()} appointments`)
                        }
                      </h5>
                      <p className="text-muted mb-3">
                        {showSearchResults
                          ? (searchedAppointment
                              ? 'The appointment details are displayed in the table above.'
                              : `No appointment found for ID "${searchAppointmentId}". Please check the ID and try again.`)
                          : (statusFilter === 'all'
                              ? 'You haven\'t booked any appointments yet.'
                              : `You don't have any appointments with status "${getStatusText(statusFilter)}".`
                            )
                        }
                      </p>
                      {showSearchResults && !searchedAppointment && (
                        <Button
                          variant="outline-primary"
                          onClick={() => {
                            setSearchAppointmentId('');
                            setSearchedAppointment(null);
                            setShowSearchResults(false);
                          }}
                        >
                          <span className="me-2">🔄</span>
                          Show All Appointments
                        </Button>
                      )}
                      {!showSearchResults && (
                        <Button
                          variant="primary"
                          onClick={() => navigate('/patient')}
                        >
                          <span className="me-2">📅</span>
                          Book Your First Appointment
                        </Button>
                      )}
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        ) : (
          <Row className="mb-4">
            <Col>
              <Card className="border-0 shadow-sm">
                <Card.Body className="text-center py-5">
                  <div className="mb-3">
                    <span className="fs-1 text-muted">🔐</span>
                  </div>
                  <h5 className="text-muted mb-2">Authentication Required</h5>
                  <p className="text-muted mb-3">Please log in to view your appointments.</p>
                  <Button variant="primary" href="/login">
                    <span className="me-2">🚪</span>
                    Go to Login
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        {/* Cancel Appointment Modal */}
        <Modal show={showCancelModal} onHide={() => setShowCancelModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Cancel Appointment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Are you sure you want to cancel this appointment?</p>
            {selectedAppointment && (
              <div className="bg-light p-3 rounded">
                <strong>Appointment Details:</strong><br/>
                Date: {selectedAppointment.appointmentDate ? new Date(selectedAppointment.appointmentDate).toLocaleDateString() : 'N/A'}<br/>
                Time: {selectedAppointment.startTime && selectedAppointment.endTime ? `${selectedAppointment.startTime} - ${selectedAppointment.endTime}` : 'N/A'}<br/>
                Doctor: {doctors.find(d => d.id?.toString() === selectedAppointment.doctorId?.toString())?.name || `Doctor ID: ${selectedAppointment.doctorId}`}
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
      </Container>
    </div>
  );
}
