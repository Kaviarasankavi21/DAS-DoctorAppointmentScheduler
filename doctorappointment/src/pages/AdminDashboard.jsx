// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : AdminDashboard.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Admin dashboard for managing doctors, patients, appointments, and system settings.
// ====================================================================================================

/**
 * Admin Dashboard Component
 * -------------------------------------------------------------------------
 * Centralized administration interface providing CRUD operations for:
 * - Doctors management
 * - Patients management
 * - Appointments oversight
 * - System analytics and reporting
 * 
 * Features role-based access control and comprehensive data visualization
 * for administrative oversight.
 */

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Spinner, Alert, Badge, Modal, Form, Tabs, Tab, Navbar, Nav, NavDropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getDoctors, deleteDoctor, createDoctor, updateDoctor } from '../services/doctorsService';
import { getPatients, deletePatient, createPatient, updatePatient } from '../services/patientsService';
import { getAppointments, cancelAppointment, updateAppointmentStatus } from '../services/appointmentsService';
import { getAppointmentHistories } from '../services/appointmentHistoryService';
import { logout } from '../services/authService';

/**
 * Main AdminDashboard functional component
 * Handles all admin-specific operations and state management
 * @returns {JSX.Element} Rendered admin dashboard interface
 */
export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  
  // ==============================
  // Component State Management
  // ==============================
  
  /**
   * Core data states for managing application data
   * @type {Array} doctors - List of all doctors in the system
   * @type {Array} patients - List of all registered patients
   * @type {Array} appointments - All scheduled appointments
   * @type {Array} histories - Audit trail of appointment activities
   */
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [histories, setHistories] = useState([]);
  
  /**
   * UI State Management
   * -----------------
   * Controls visibility and state of modals and forms
   */
  // Modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [editingPatient, setEditingPatient] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [deleteType, setDeleteType] = useState(''); // 'doctor' or 'patient'

  // Form states
  const [doctorForm, setDoctorForm] = useState({
    firstname: '',
    lastname: '',
    specialization: '',
    yearsofexperience: '',
    consultationfee: '',
    phone: '',
    email: '',
    address: ''
  });

  const [patientForm, setPatientForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    gender: '',
    dob: '',
    address: '',
    bloodGroup: '',
    emergencyContact: ''
  });

  /**
   * Handles user logout
   * Clears authentication and redirects to login page
   */
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  /**
   * Fetches and loads all dashboard data from the API
   * @async
   * @function loadData
   * @returns {Promise<void>}
   */
  const loadData = async () => {
    console.log('🔄 Loading dashboard data...');
    
    try {
      setLoading(true);
      setError('');
      
      console.log('📡 Fetching data from APIs...');
      const [doctorsData, patientsData, appointmentsData, historiesData] = await Promise.all([
        getDoctors().catch((err) => {
          console.error('❌ Failed to fetch doctors:', err);
          return [];
        }),
        getPatients().catch((err) => {
          console.error('❌ Failed to fetch patients:', err);
          return [];
        }),
        getAppointments().catch((err) => {
          console.error('❌ Failed to fetch appointments:', err);
          return [];
        }),
        getAppointmentHistories().catch((err) => {
          console.error('❌ Failed to fetch histories:', err);
          return [];
        })
      ]);

      console.log('📊 Raw API responses:');
      console.log('  - Doctors:', doctorsData);
      console.log('  - Patients:', patientsData);
      console.log('  - Appointments:', appointmentsData);
      console.log('  - Histories:', historiesData);

      const processedDoctors = Array.isArray(doctorsData) ? doctorsData : doctorsData?.items || [];
      const processedPatients = Array.isArray(patientsData) ? patientsData : patientsData?.items || [];
      const processedAppointments = Array.isArray(appointmentsData) ? appointmentsData : appointmentsData?.items || [];
      const processedHistories = Array.isArray(historiesData) ? historiesData : historiesData?.items || [];
      
      console.log('✅ Processed data counts:');
      console.log('  - Doctors:', processedDoctors.length);
      console.log('  - Patients:', processedPatients.length);
      console.log('  - Appointments:', processedAppointments.length);
      console.log('  - Histories:', processedHistories.length);
      
      // Debug logging for doctors structure
      if (processedDoctors.length > 0) {
        console.log('👨‍⚕️ Sample doctor structure:', processedDoctors[0]);
      }
      
      // Force state updates
      setDoctors([...processedDoctors]); // Use spread to force re-render
      setPatients([...processedPatients]);
      setAppointments([...processedAppointments]);
      setHistories([...processedHistories]);
      
      console.log('✅ State updated successfully');
      
    } catch (e) {
      const errorMsg = 'Failed to load dashboard data';
      console.error('❌ Dashboard loading error:', e);
      setError(`${errorMsg}: ${e.message}`);
    } finally {
      setLoading(false);
      console.log('🏁 Data loading completed');
    }
  };

  /**
   * Handles deletion of a doctor
   * @async
   * @function handleDeleteDoctor
   * @returns {Promise<void>}
   */
  const handleDeleteDoctor = async () => {
    if (!selectedItem) return;
    
    try {
      setActionLoading(true);
      await deleteDoctor(selectedItem.id);
      setSuccessMessage('Doctor deleted successfully');
      setShowDeleteModal(false);
      setSelectedItem(null);
      await loadData(); // Refresh data
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Failed to delete doctor');
    } finally {
      setActionLoading(false);
    }
  };

  /**
   * Handles deletion of a patient
   * @async
   * @function handleDeletePatient
   * @returns {Promise<void>}
   */
  const handleDeletePatient = async () => {
    if (!selectedItem) return;
    
    try {
      setActionLoading(true);
      await deletePatient(selectedItem.id);
      setSuccessMessage('Patient deleted successfully');
      setShowDeleteModal(false);
      setSelectedItem(null);
      await loadData(); // Refresh data
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Failed to delete patient');
    } finally {
      setActionLoading(false);
    }
  };

  /**
   * Generic delete handler that routes to specific deletion method
   * based on the entity type
   * @async
   * @function handleDelete
   * @returns {Promise<void>}
   */
  const handleDelete = async () => {
    if (deleteType === 'doctor') {
      await handleDeleteDoctor();
    } else if (deleteType === 'patient') {
      await handleDeletePatient();
    }
  };

  /**
   * Resets the doctor form to its initial state
   * @function resetDoctorForm
   */
  const resetDoctorForm = () => {
    setDoctorForm({
      firstname: '',
      lastname: '',
      specialization: '',
      yearsofexperience: '',
      consultationfee: '',
      phone: '',
      email: '',
      address: ''
    });
    setEditingDoctor(null);
  };

  /**
   * Resets the patient form to its initial state
   * @function resetPatientForm
   */
  const resetPatientForm = () => {
    setPatientForm({
      firstName: '',
      lastName: '',
      phone: '',
      gender: '',
      dob: '',
      address: '',
      bloodGroup: '',
      emergencyContact: ''
    });
    setEditingPatient(null);
  };

  // Handle doctor form submission
  const handleDoctorSubmit = async (e) => {
    e.preventDefault();
    
    console.log('🔄 Submitting doctor form...');
    console.log('📋 Form data:', doctorForm);
    console.log('👨‍⚕️ Editing doctor:', editingDoctor);
    
    try {
      setActionLoading(true);
      setError(''); // Clear previous errors
      
      // Validate required fields
      if (!doctorForm.firstname?.trim()) {
        throw new Error('First name is required');
      }
      if (!doctorForm.lastname?.trim()) {
        throw new Error('Last name is required');
      }
      if (!doctorForm.specialization?.trim()) {
        throw new Error('Specialization is required');
      }
      
      // Prepare the payload with proper data types and validation
      const payload = {
        firstname: doctorForm.firstname.trim(),
        lastname: doctorForm.lastname.trim(),
        specialization: doctorForm.specialization.trim(),
        yearsofexperience: doctorForm.yearsofexperience ? parseInt(doctorForm.yearsofexperience) : 0,
        consultationfee: doctorForm.consultationfee ? parseFloat(doctorForm.consultationfee) : 0,
        phone: doctorForm.phone?.trim() || '',
        email: doctorForm.email?.trim() || '',
        address: doctorForm.address?.trim() || ''
      };
      
      console.log('📤 Payload to send:', payload);
      
      if (editingDoctor) {
        // Handle update operation - the service now handles all ID variations
        console.log('👨‍⚕️ Editing doctor data:', editingDoctor);

        // Get the primary doctor ID (service will handle variations)
        const doctorId = editingDoctor.doctorid || editingDoctor.id || editingDoctor.Doctorid || editingDoctor.DoctorId;

        if (!doctorId) {
          throw new Error('No valid doctor ID found for update operation');
        }

        console.log('🔄 Updating doctor with ID:', doctorId);
        await updateDoctor(doctorId, payload);
        console.log('✅ Doctor updated successfully');
        setSuccessMessage('Doctor updated successfully');

      } else {
        // Handle create operation
        console.log('➕ Creating new doctor');

        try {
          const result = await createDoctor(payload);
          console.log('✅ Doctor created successfully:', result);
          setSuccessMessage('Doctor created successfully');
        } catch (createError) {
          console.error('❌ Create failed:', createError);

          // Check if it's a validation error
          if (createError.response?.status === 400) {
            const errorMessage = createError.response?.data?.message || createError.message;
            if (errorMessage.includes('duplicate') || errorMessage.includes('already exists')) {
              throw new Error('A doctor with this information already exists');
            } else if (errorMessage.includes('validation') || errorMessage.includes('required')) {
              throw new Error(`Validation error: ${errorMessage}`);
            }
          }

          throw createError;
        }
      }

      // Close modal and reset form
      setShowDoctorModal(false);
      resetDoctorForm();

      // Force refresh the data to show changes
      console.log('🔄 Refreshing dashboard data...');
      await loadData();

      // Force a small delay to ensure state updates
      setTimeout(() => {
        console.log('✅ Data refresh completed');
        console.log('📊 Current doctors count:', doctors.length);
      }, 500);
      
    } catch (e) {
      console.error('❌ Doctor save error:', e);
      
      let errorMessage = 'Failed to save doctor';
      
      if (e.response?.data?.message) {
        errorMessage = e.response.data.message;
      } else if (e.message) {
        errorMessage = e.message;
      }
      
      // Handle specific error types
      if (errorMessage.includes('ID mismatch')) {
        errorMessage = 'Doctor ID mismatch. Please try refreshing the page and try again.';
      } else if (errorMessage.includes('400')) {
        errorMessage = 'Invalid data provided. Please check all fields and try again.';
      } else if (errorMessage.includes('404')) {
        errorMessage = 'Doctor not found. Please refresh the page and try again.';
      }
      
      setError(errorMessage);
    } finally {
      setActionLoading(false);
    }
  };

  // Handle patient form submission
  const handlePatientSubmit = async (e) => {
    e.preventDefault();
    try {
      setActionLoading(true);

      // Validate required fields
      if (!patientForm.firstName?.trim()) {
        setError('First name is required');
        return;
      }
      if (!patientForm.lastName?.trim()) {
        setError('Last name is required');
        return;
      }
      if (!patientForm.phone?.trim()) {
        setError('Phone number is required');
        return;
      }
      if (!patientForm.gender) {
        setError('Gender is required');
        return;
      }

      // Validate field lengths to match API constraints
      if (patientForm.firstName?.trim().length > 7) {
        setError('First name cannot exceed 7 characters');
        return;
      }
      if (patientForm.lastName?.trim().length > 6) {
        setError('Last name cannot exceed 6 characters');
        return;
      }
      if (patientForm.phone?.trim().length > 10) {
        setError('Phone number cannot exceed 10 digits');
        return;
      }
      if (patientForm.bloodGroup?.length > 10) {
        setError('Blood group field cannot exceed 10 characters');
        return;
      }
      if (patientForm.emergencyContact?.trim().length > 10) {
        setError('Emergency contact cannot exceed 10 digits');
        return;
      }

      const patientData = {
        Firstname: patientForm.firstName.trim(),
        Lastname: patientForm.lastName.trim(),
        Gender: patientForm.gender,
        Dob: patientForm.dob && patientForm.dob.trim() !== '' ? patientForm.dob : null,
        Phone: patientForm.phone.trim(),
        Address: patientForm.address?.trim() || '',
        BloodGroup: patientForm.bloodGroup || '',
        EmergencyContact: patientForm.emergencyContact?.trim() || ''
      };

      // Only include ID fields if editing existing patient
      if (editingPatient) {
        patientData.Patientid = editingPatient.Patientid ?? editingPatient.patientid;
        patientData.Userid = editingPatient.Userid ?? editingPatient.userid;
      }

      console.log('📤 Sending patient data:', patientData);
      console.log('📋 Additional form data (not sent to API):', {});

      const payload = patientData;

      if (editingPatient) {
        await updatePatient(editingPatient.Patientid ?? editingPatient.patientid, payload);
        setSuccessMessage('Patient updated successfully');
      } else {
        await createPatient(payload);
        setSuccessMessage('Patient created successfully');
      }

      setShowPatientModal(false);
      resetPatientForm();
      await loadData();
    } catch (e) {
      console.error('❌ Patient save error:', e);
      setError(e?.response?.data?.message || e.message || 'Failed to save patient');
    } finally {
      setActionLoading(false);
    }
  };

  // Open doctor modal for editing
  const openDoctorModal = (doctor = null) => {
    if (doctor) {
      setEditingDoctor(doctor);
      setDoctorForm({
        firstname: doctor.firstname || '',
        lastname: doctor.lastname || '',
        specialization: doctor.specialization || '',
        yearsofexperience: doctor.yearsofexperience || '',
        consultationfee: doctor.consultationfee || '',
        phone: doctor.phone || '',
        email: doctor.email || '',
        address: doctor.address || ''
      });
    } else {
      resetDoctorForm();
    }
    setShowDoctorModal(true);
  };

  // Open patient modal for editing
  const openPatientModal = (patient = null) => {
    if (patient) {
      setEditingPatient(patient);
      setPatientForm({
        firstName: patient.Firstname ?? patient.firstName ??
                  patient.firstname ?? patient.FirstName ?? '',
        lastName: patient.Lastname ?? patient.lastName ??
                 patient.lastname ?? patient.LastName ?? '',
        phone: patient.Phone ?? patient.phone ??
              patient.phoneNumber ?? patient.PhoneNumber ?? '',
        gender: patient.Gender ?? patient.gender ??
               patient.genderType ?? patient.GenderType ?? '',
        dob: patient.Dob ?? patient.dob ??
            patient.dateOfBirth ?? patient.DateOfBirth ?? '',
        address: patient.Address ?? patient.address ??
                patient.patientAddress ?? patient.PatientAddress ?? '',
        bloodGroup: patient.BloodGroup ?? patient.bloodGroup ??
                   patient.bloodType ?? patient.BloodType ?? '',
        emergencyContact: patient.EmergencyContact ?? patient.emergencyContact ??
                         patient.emergencyPhone ?? patient.EmergencyPhone ?? ''
      });
    } else {
      resetPatientForm();
    }
    setShowPatientModal(true);
  };

  // Handle appointment status update
  const handleUpdateAppointmentStatus = async (appointmentId, newStatus) => {
    try {
      setActionLoading(true);
      await updateAppointmentStatus(appointmentId, newStatus);
      setSuccessMessage(`Appointment ${newStatus.toLowerCase()} successfully`);
      await loadData(); // Refresh data
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Failed to update appointment');
    } finally {
      setActionLoading(false);
    }
  };

  // Handle appointment cancellation
  const handleCancelAppointment = async (appointmentId) => {
    try {
      setActionLoading(true);
      await cancelAppointment(appointmentId);
      setSuccessMessage('Appointment cancelled successfully');
      await loadData(); // Refresh data
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Failed to cancel appointment');
    } finally {
      setActionLoading(false);
    }
  };

  // Get status badge variant
  const getStatusVariant = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'warning';
      case 'scheduled': return 'primary';
      case 'confirmed': return 'info';
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      case 'no-show': return 'secondary';
      default: return 'secondary';
    }
  };

  useEffect(() => {
    loadData();
  }, []);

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
        <p>Loading admin dashboard...</p>
      </Container>
    );
  }

  return (
    <>
      {/* Professional & Neat Navigation Bar */}
      <Navbar 
        bg="white" 
        variant="light" 
        expand="lg" 
        className="shadow border-bottom"
        style={{ minHeight: '70px' }}
      >
        <Container>
          <Navbar.Brand 
            href="#" 
            className="d-flex align-items-center fw-bold text-primary"
            style={{ fontSize: '1.5rem' }}
          >
            <div 
              className="me-3 d-flex align-items-center justify-content-center rounded-circle bg-primary text-white"
              style={{ width: '45px', height: '45px', fontSize: '1.2rem' }}
            >
              🏥
            </div>
            <div>
              <span className="text-dark">DAS</span>
              <span className="text-primary ms-1">Admin</span>
            </div>
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto ms-4">
              <Nav.Link 
                href="#overview" 
                active={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`px-3 py-2 mx-1 rounded-pill fw-semibold ${
                  activeTab === 'overview' 
                    ? 'bg-primary text-white' 
                    : 'text-dark hover-bg-light'
                }`}
                style={{ 
                  transition: 'all 0.3s ease',
                  fontSize: '0.95rem'
                }}
              >
                <i className="me-2">📊</i>
                Overview
              </Nav.Link>
              <Nav.Link 
                href="#doctors" 
                active={activeTab === 'doctors'}
                onClick={() => setActiveTab('doctors')}
                className={`px-3 py-2 mx-1 rounded-pill fw-semibold d-flex align-items-center ${
                  activeTab === 'doctors' 
                    ? 'bg-primary text-white' 
                    : 'text-dark hover-bg-light'
                }`}
                style={{ 
                  transition: 'all 0.3s ease',
                  fontSize: '0.95rem'
                }}
              >
                <i className="me-2">👨‍⚕️</i>
                Doctors
                <Badge 
                  bg={activeTab === 'doctors' ? 'light' : 'primary'} 
                  text={activeTab === 'doctors' ? 'dark' : 'white'}
                  className="ms-2"
                  style={{ fontSize: '0.7rem' }}
                >
                  {doctors.length}
                </Badge>
              </Nav.Link>
              <Nav.Link 
                href="#patients" 
                active={activeTab === 'patients'}
                onClick={() => setActiveTab('patients')}
                className={`px-3 py-2 mx-1 rounded-pill fw-semibold d-flex align-items-center ${
                  activeTab === 'patients' 
                    ? 'bg-primary text-white' 
                    : 'text-dark hover-bg-light'
                }`}
                style={{ 
                  transition: 'all 0.3s ease',
                  fontSize: '0.95rem'
                }}
              >
                <i className="me-2">👥</i>
                Patients
                <Badge 
                  bg={activeTab === 'patients' ? 'light' : 'success'} 
                  text={activeTab === 'patients' ? 'dark' : 'white'}
                  className="ms-2"
                  style={{ fontSize: '0.7rem' }}
                >
                  {patients.length}
                </Badge>
              </Nav.Link>
              <Nav.Link 
                href="#appointments" 
                active={activeTab === 'appointments'}
                onClick={() => setActiveTab('appointments')}
                className={`px-3 py-2 mx-1 rounded-pill fw-semibold d-flex align-items-center ${
                  activeTab === 'appointments' 
                    ? 'bg-primary text-white' 
                    : 'text-dark hover-bg-light'
                }`}
                style={{ 
                  transition: 'all 0.3s ease',
                  fontSize: '0.95rem'
                }}
              >
                <i className="me-2">📅</i>
                Appointments
                <Badge 
                  bg={activeTab === 'appointments' ? 'light' : 'info'} 
                  text={activeTab === 'appointments' ? 'dark' : 'white'}
                  className="ms-2"
                  style={{ fontSize: '0.7rem' }}
                >
                  {appointments.length}
                </Badge>
              </Nav.Link>
            </Nav>
            
            <Nav>
              <NavDropdown 
                title={
                  <span className="d-flex align-items-center text-dark fw-semibold">
                    <i className="me-2">⚙️</i>
                    Admin
                  </span>
                } 
              > 
                <NavDropdown.Item 
                  onClick={handleLogout} 
                  className="py-2 px-3 text-danger fw-semibold"
                  style={{ fontSize: '0.9rem' }}
                >
                  <i className="me-3"></i>
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="py-4">
        <Row className="mb-4">
          <Col>
            <h2 className="mb-1">Admin Dashboard</h2>
            <p className="text-muted">Manage doctors, patients, appointments, and system data.</p>
          </Col>
        </Row>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
      {successMessage && <Alert variant="success" className="mb-4">{successMessage}</Alert>}

      {/* Overview Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-primary">{doctors.length}</h3>
              <p className="text-muted mb-0">Total Doctors</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-success">{patients.length}</h3>
              <p className="text-muted mb-0">Total Patients</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-warning">{appointments.length}</h3>
              <p className="text-muted mb-0">Total Appointments</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-info">{histories.length}</h3>
              <p className="text-muted mb-0">History Records</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Tabs for different sections */}
      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
        

        <Tab eventKey="doctors" title={`Doctors (${doctors.length})`}>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Manage Doctors</h5>
              <Button variant="primary" size="sm" onClick={() => openDoctorModal()}>
                ➕ Add New Doctor
              </Button>
            </Card.Header>
            <Card.Body className="p-0">
              {doctors.length > 0 ? (
                <Table responsive striped hover className="mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Specialization</th>
                      <th>Experience</th>
                      <th>Fee</th>
                      <th>Phone</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctors.map((doctor, index) => (
                      <tr key={doctor.doctorid ?? doctor.id ?? index}>
                        <td>{doctor.doctorid ?? doctor.id}</td>
                        <td>{doctor.firstname} {doctor.lastname}</td>
                        <td>{doctor.specialization || '-'}</td>
                        <td>{doctor.yearsofexperience ? `${doctor.yearsofexperience} years` : '-'}</td>
                        <td>{doctor.consultationfee ? `₹${doctor.consultationfee}` : '-'}</td>
                        <td>{doctor.phone || '-'}</td>
                        <td>
                          <div className="d-flex gap-1">
                            <Button 
                              variant="outline-primary" 
                              size="sm"
                              onClick={() => openDoctorModal(doctor)}
                            >
                              ✏️ Edit
                            </Button>
                            <Button 
                              variant="outline-danger" 
                              size="sm"
                              onClick={() => {
                                setSelectedItem({id: doctor.doctorid ?? doctor.id, name: `${doctor.firstname} ${doctor.lastname}`});
                                setDeleteType('doctor');
                                setShowDeleteModal(true);
                              }}
                            >
                              🗑️ Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-5">
                  <p className="text-muted">No doctors found.</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Tab>

       <Tab eventKey="patients" title={`Patients (${patients.length})`}>
  <Card>
    <Card.Header className="d-flex justify-content-between align-items-center">
      <h5 className="mb-0">Manage Patients</h5>
      <Button
        variant="success"
        size="sm"
        onClick={() => openPatientModal()}
      >
        ➕ Add New Patient
      </Button>
    </Card.Header>

    <Card.Body className="p-0">
      {patients.length > 0 ? (
        <Table responsive striped hover className="mb-0">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Address</th>
              <th>Blood Group</th>
              <th>Emergency Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, index) => {
              const id = patient.Patientid ?? patient.patientid ?? index;

              // Try to get first name - check multiple possible field names
              const firstname = patient.Firstname ?? patient.firstName ??
                               patient.firstname ?? patient.FirstName ?? 'N/A';

              // Try to get last name - check multiple possible field names
              const lastname = patient.Lastname ?? patient.lastName ??
                              patient.lastname ?? patient.LastName ?? '';

              const phone = patient.Phone ?? patient.phone ??
                           patient.PhoneNumber ?? patient.phoneNumber ?? 'N/A';

              const gender = patient.Gender ?? patient.gender ??
                            patient.GenderType ?? patient.genderType ?? 'N/A';

              const dob = patient.Dob ?? patient.dob ??
                         patient.DateOfBirth ?? patient.dateOfBirth ?? 'N/A';

              const address = patient.Address ?? patient.address ??
                             patient.PatientAddress ?? patient.patientAddress ?? 'N/A';

              const bloodGroup = patient.BloodGroup ?? patient.bloodGroup ??
                                patient.BloodType ?? patient.bloodType ?? 'N/A';

              const emergencyContact = patient.EmergencyContact ?? patient.emergencyContact ??
                                      patient.EmergencyPhone ?? patient.emergencyPhone ?? 'N/A';

              const fullName = `${firstname} ${lastname}`.trim() || 'N/A';

              return (
                <tr key={id}>
                  <td>{id}</td>
                  <td>{firstname}</td>
                  <td>{lastname}</td>
                  <td>{phone}</td>
                  <td>{gender}</td>
                  <td>{dob}</td>
                  <td>{address}</td>
                  <td>{bloodGroup}</td>
                  <td>{emergencyContact}</td>
                  <td>
                    <div className="d-flex gap-1">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => openPatientModal(patient)}
                      >
                        ✏️ Edit
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => {
                          const patientFirstName = patient.Firstname ?? patient.firstName ??
                                                  patient.firstname ?? patient.FirstName ?? 'Unknown';
                          const patientLastName = patient.Lastname ?? patient.lastName ??
                                                 patient.lastname ?? patient.LastName ?? '';
                          const patientName = `${patientFirstName} ${patientLastName}`.trim() || 'Unknown Patient';
                          setSelectedItem({id: patient.Patientid ?? patient.patientid, name: patientName});
                          setDeleteType('patient');
                          setShowDeleteModal(true);
                        }}
                      >
                        🗑️ Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      ) : (
        <div className="text-center py-5">
          <p className="text-muted">No patients found.</p>
        </div>
      )}
    </Card.Body>
  </Card>
</Tab>


        <Tab eventKey="appointments" title={`Appointments (${appointments.length})`}>
          <Card>
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Manage Appointments</h5>
                <Button variant="primary" size="sm" onClick={loadData} disabled={loading}>
                  <i className="fas fa-sync-alt me-1"></i>
                  {loading ? 'Refreshing...' : 'Refresh'}
                </Button>
              </div>
            </Card.Header>
            <Card.Body className="p-0">
              {appointments.length > 0 ? (
                <Table responsive striped hover className="mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Doctor</th>
                      <th>Patient</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appointment, index) => {
                      const doctor = doctors.find(d => (d.doctorid ?? d.id)?.toString() === (appointment.doctorid ?? appointment.Doctorid)?.toString());
                      const patient = patients.find(p => (p.patientId ?? p.id)?.toString() === (appointment.patientid ?? appointment.Patientid)?.toString());

                      return (
                        <tr key={appointment.appointmentid ?? appointment.Appointmentid ?? appointment.id ?? index}>
                          <td>{appointment.appointmentid ?? appointment.Appointmentid ?? appointment.id}</td>
                          <td>
                            {(appointment.appointmentDate ?? appointment.AppointmentDate)
                              ? new Date(appointment.appointmentDate ?? appointment.AppointmentDate).toLocaleDateString()
                              : '-'
                            }
                          </td>
                          <td>
                            {(appointment.startTime ?? appointment.StartTime) && (appointment.endTime ?? appointment.EndTime)
                              ? `${appointment.startTime ?? appointment.StartTime} - ${appointment.endTime ?? appointment.EndTime}`
                              : '-'
                            }
                          </td>
                          <td>{doctor ? `${doctor.firstname} ${doctor.lastname}` : `ID: ${appointment.doctorid ?? appointment.Doctorid}`}</td>
                          <td>{patient ? `${(patient.firstName ?? patient.Firstname ?? patient.firstname ?? patient.FirstName ?? 'Unknown')} ${(patient.lastName ?? patient.Lastname ?? patient.lastname ?? patient.LastName ?? '')}`.trim() || 'Unknown Patient' : `ID: ${appointment.patientid ?? appointment.Patientid}`}</td>
                          <td>
                            <Badge bg={getStatusVariant(appointment.status ?? appointment.Status)}>
                              {(appointment.status ?? appointment.Status) || 'Unknown'}
                            </Badge>
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              {(appointment.status ?? appointment.Status)?.toLowerCase() === 'pending' && (
                                <>
                                  <Button
                                    variant="outline-success"
                                    size="sm"
                                    onClick={() => handleUpdateAppointmentStatus(appointment.appointmentid ?? appointment.Appointmentid ?? appointment.id, 'Confirmed')}
                                    disabled={actionLoading}
                                  >
                                    Complete
                                  </Button>
                                  <Button
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={() => handleCancelAppointment(appointment.appointmentid ?? appointment.Appointmentid ?? appointment.id)}
                                    disabled={actionLoading}
                                  >
                                    Cancel
                                  </Button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-5">
                  <p className="text-muted">No appointments found.</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete this item?</p>
          {selectedItem && (
            <div className="bg-light p-3 rounded">
              <strong>Item:</strong> {selectedItem.name}<br/>
              <strong>ID:</strong> {selectedItem.id}
            </div>
          )}
          <Alert variant="warning" className="mt-3">
            <small>This action cannot be undone.</small>
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="danger" 
            onClick={handleDelete}
            disabled={actionLoading}
          >
            {actionLoading ? 'Deleting...' : 'Delete'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Doctor Add/Edit Modal */}
      <Modal show={showDoctorModal} onHide={() => setShowDoctorModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleDoctorSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>First Name *</Form.Label>
                  <Form.Control
                    type="text"
                    value={doctorForm.firstname}
                    onChange={(e) => setDoctorForm({...doctorForm, firstname: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Last Name *</Form.Label>
                  <Form.Control
                    type="text"
                    value={doctorForm.lastname}
                    onChange={(e) => setDoctorForm({...doctorForm, lastname: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Specialization *</Form.Label>
                  <Form.Control
                    type="text"
                    value={doctorForm.specialization}
                    onChange={(e) => setDoctorForm({...doctorForm, specialization: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Years of Experience</Form.Label>
                  <Form.Control
                    type="number"
                    value={doctorForm.yearsofexperience}
                    onChange={(e) => setDoctorForm({...doctorForm, yearsofexperience: e.target.value})}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Consultation Fee</Form.Label>
                  <Form.Control
                    type="number"
                    value={doctorForm.consultationfee}
                    onChange={(e) => setDoctorForm({...doctorForm, consultationfee: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    value={doctorForm.phone}
                    onChange={(e) => setDoctorForm({...doctorForm, phone: e.target.value})}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={doctorForm.email}
                onChange={(e) => setDoctorForm({...doctorForm, email: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={doctorForm.address}
                onChange={(e) => setDoctorForm({...doctorForm, address: e.target.value})}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowDoctorModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={actionLoading}>
              {actionLoading ? 'Saving...' : (editingDoctor ? 'Update Doctor' : 'Add Doctor')}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Patient Add/Edit Modal */}
      <Modal show={showPatientModal} onHide={() => setShowPatientModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingPatient ? 'Edit Patient' : 'Add New Patient'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handlePatientSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>First Name *</Form.Label>
                  <Form.Control
                    type="text"
                    value={patientForm.firstName}
                    onChange={(e) => setPatientForm({...patientForm, firstName: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Last Name *</Form.Label>
                  <Form.Control
                    type="text"
                    value={patientForm.lastName}
                    onChange={(e) => setPatientForm({...patientForm, lastName: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    pattern="[0-9]{10}"
                    placeholder="10-digit phone number"
                    value={patientForm.phone}
                    onChange={(e) => setPatientForm({...patientForm, phone: e.target.value})}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Gender</Form.Label>
                  <Form.Select
                    value={patientForm.gender}
                    onChange={(e) => setPatientForm({...patientForm, gender: e.target.value})}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Date of Birth</Form.Label>
                  <Form.Control
                    type="date"
                    value={patientForm.dob}
                    onChange={(e) => setPatientForm({...patientForm, dob: e.target.value})}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Blood Group</Form.Label>
                  <Form.Select
                    value={patientForm.bloodGroup}
                    onChange={(e) => setPatientForm({...patientForm, bloodGroup: e.target.value})}
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Emergency Contact</Form.Label>
                  <Form.Control
                    type="tel"
                    pattern="[0-9]{10}"
                    placeholder="Emergency contact number"
                    value={patientForm.emergencyContact}
                    onChange={(e) => setPatientForm({...patientForm, emergencyContact: e.target.value})}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={patientForm.address}
                onChange={(e) => setPatientForm({...patientForm, address: e.target.value})}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowPatientModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="success" disabled={actionLoading}>
              {actionLoading ? 'Saving...' : (editingPatient ? 'Update Patient' : 'Add Patient')}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
      </Container>
    </>
  );
}
