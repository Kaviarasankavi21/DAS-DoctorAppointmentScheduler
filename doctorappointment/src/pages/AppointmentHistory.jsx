/**
 * @file AppointmentHistory.jsx
 * @description Displays and manages appointment history with filtering and search capabilities.
 * Supports different views for admin, doctor, and patient roles with appropriate data filtering.
 * 
 * @author Kaviarasan K (Developer, Bosco Soft Tech)
 * @created 20-Oct-2025
 * @lastModified 28-Oct-2025
 * 
 * @features
 * - Role-based data filtering (Admin/Doctor/Patient)
 * - Advanced filtering by patient or doctor
 * - Status-based filtering and visual indicators
 * - Responsive table layout with loading states
 * - Debugging tools for development
 */

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Spinner, Alert, Badge, Form } from 'react-bootstrap';
import { getAppointments, getAppointmentsByPatient, getAppointmentsByDoctor } from '../services/appointmentsService';
import { getDoctors } from '../services/doctorsService';
import { getPatients } from '../services/patientsService';
import { getStoredUser } from '../services/authService';
import { debugPatientId, fixPatientId } from '../utils/patientIdFixer';

/**
 * AppointmentHistory Component
 * 
 * @description
 * Main component for displaying and managing appointment history. Handles data loading,
 * filtering, and display based on user role and selected filters. Supports different
 * views for admin, doctor, and patient roles.
 * 
 * @returns {JSX.Element} The appointment history interface
 */
export default function AppointmentHistory() {
  /** @type {[Array, Function]} List of appointment history records */
  const [histories, setHistories] = useState([]);
  
  /** @type {[boolean, Function]} Loading state indicator */
  const [loading, setLoading] = useState(true);
  
  /** @type {[string, Function]} Error message state */
  const [error, setError] = useState('');
  
  /** @type {[string, Function]} Warning message state */
  const [warning, setWarning] = useState('');
  
  /** @type {[string, Function]} Current filter type ('all', 'patient', 'doctor') */
  const [filter, setFilter] = useState('all');
  
  /** @type {[string, Function]} Currently selected ID for filtering */
  const [selectedId, setSelectedId] = useState('');
  
  /** @type {[Array, Function]} List of doctors for reference */
  const [doctors, setDoctors] = useState([]);
  
  /** @type {[Array, Function]} List of patients for reference */
  const [patients, setPatients] = useState([]);

  const user = getStoredUser();
  const userRole = (user?.role || user?.Role || '').toLowerCase();
  const patientId = user?.patientId ?? user?.Patientid ?? user?.PatientId ?? user?.patient_id ?? user?.userid ?? user?.Userid ?? user?.UserId ?? user?.userId ?? user?.user_id ?? user?.id ?? user?.Id ?? user?.ID;
  const doctorId = user?.doctorId ?? user?.Doctorid ?? user?.DoctorId ?? user?.doctor_id ?? user?.id;

  console.log('AppointmentHistory - User:', user);
  console.log('AppointmentHistory - User Role:', userRole);
  console.log('AppointmentHistory - Patient ID:', patientId);
  console.log('AppointmentHistory - Doctor ID:', doctorId);

  /**
   * Normalizes appointment data to a consistent format
   * @param {Object} a - Raw appointment data from API
   * @returns {Object} Normalized appointment object with consistent property names
   */
  const normalizeAppointment = (a) => ({
    id: a.appointmentid ?? a.Appointmentid ?? a.id ?? a.appointmentId,
    appointmentId: a.appointmentid ?? a.Appointmentid ?? a.id ?? a.appointmentId,
    patientId: a.patientid ?? a.Patientid ?? a.patientId ?? a.PatientId,
    doctorId: a.doctorid ?? a.Doctorid ?? a.doctorId ?? a.DoctorId,
    appointmentDate: a.appointmentDate ?? a.AppointmentDate,
    startTime: a.startTime ?? a.StartTime,
    endTime: a.endTime ?? a.EndTime,
    status: a.status ?? a.Status ?? 'Unknown',
    notes: a.notes ?? a.Notes ?? '',
    createdAt: a.createdAt ?? a.CreatedAt,
    updatedAt: a.updatedAt ?? a.UpdatedAt,
    // We'll resolve patient and doctor names from the loaded data
    patientName: '',
    doctorName: '',
  });

  /**
   * Loads initial data including appointments, doctors, and patients
   * Handles role-based data fetching and error states
   * @effect
   */
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        
        // Load doctors and patients for name resolution and filtering
        const [doctorsData, patientsData] = await Promise.all([
          getDoctors().catch(() => []),
          getPatients().catch(() => [])
        ]);
        
        const doctorsList = Array.isArray(doctorsData) ? doctorsData : doctorsData?.items || [];
        const patientsList = Array.isArray(patientsData) ? patientsData : patientsData?.items || [];
        
        setDoctors(doctorsList);
        setPatients(patientsList);
        
        console.log('Loaded doctors:', doctorsList);
        console.log('Loaded patients:', patientsList);

        // Load appointments based on user role (using /api/Appointment endpoints)
        let appointmentsData = [];
        console.log('Loading appointments for role:', userRole);
        
        if (userRole === 'patient') {
          if (patientId) {
            console.log('Loading appointments for patient ID:', patientId);
            
            // First, verify if this patient ID exists in the patients list
            const patientExists = patientsList.find(p => (p.patientId ?? p.id)?.toString() === patientId?.toString());
            console.log('Patient exists in database:', patientExists);
            
            if (patientExists) {
              try {
                appointmentsData = await getAppointmentsByPatient(patientId);
              } catch (patientError) {
                console.error('Error loading patient appointments:', patientError);
                // Fallback: get all appointments and filter by patient ID
                console.log('Trying fallback: loading all appointments and filtering...');
                const allAppointments = await getAppointments();
                appointmentsData = Array.isArray(allAppointments) ? 
                  allAppointments.filter(appointment => {
                    const appointmentPatientId = appointment.patientid ?? appointment.Patientid ?? appointment.patientId ?? appointment.PatientId;
                    return appointmentPatientId?.toString() === patientId?.toString();
                  }) : [];
                console.log('Filtered patient appointments:', appointmentsData);
              }
            } else {
              const availablePatients = patientsList.map(p => ({ id: p.patientId ?? p.id, name: `${p.firstName ?? p.firstname} ${p.lastName ?? p.lastname}`.trim() }));
              console.warn('Patient ID not found in database. Available patients:', availablePatients);
              
              setWarning(`Your patient ID (${patientId}) was not found in the database. Available patients: ${availablePatients.map(p => `${p.name} (ID: ${p.id})`).join(', ')}`);
              
              // Try to find patient by other criteria or use a default
              if (patientsList.length > 0) {
                const defaultPatient = patientsList[0];
                const defaultPatientId = defaultPatient.patientId ?? defaultPatient.id;
                console.log('Using first available patient ID for demo:', defaultPatientId);
                setWarning(prev => prev + ` Using patient "${defaultPatient.firstName ?? defaultPatient.firstname} ${defaultPatient.lastName ?? defaultPatient.lastname}" (ID: ${defaultPatientId}) for demonstration.`);
                
                try {
                  appointmentsData = await getAppointmentsByPatient(defaultPatientId);
                } catch (fallbackError) {
                  console.error('Fallback patient also failed:', fallbackError);
                  appointmentsData = [];
                }
              } else {
                appointmentsData = [];
              }
            }
          } else {
            console.warn('No patient ID found for patient role');
          }
        } else if (userRole === 'doctor') {
          if (doctorId) {
            console.log('Loading appointments for doctor ID:', doctorId);
            appointmentsData = await getAppointmentsByDoctor(doctorId);
          } else {
            console.warn('No doctor ID found for doctor role');
          }
        } else {
          // Admin or default - get all appointments
          console.log('Loading all appointments for admin/default role');
          appointmentsData = await getAppointments();
        }

        console.log('Raw appointments data:', appointmentsData);
        
        const normalizedAppointments = Array.isArray(appointmentsData) 
          ? appointmentsData.map(normalizeAppointment)
          : [];
        
        // Resolve patient and doctor names
        const enrichedAppointments = normalizedAppointments.map(appointment => {
          const patient = patientsList.find(p => (p.patientId ?? p.id)?.toString() === appointment.patientId?.toString());
          const doctor = doctorsList.find(d => (d.doctorid ?? d.id)?.toString() === appointment.doctorId?.toString());
          
          return {
            ...appointment,
            patientName: patient ? `${patient.firstName ?? patient.firstname} ${patient.lastName ?? patient.lastname}`.trim() : '',
            doctorName: doctor ? `Dr. ${doctor.firstname} ${doctor.lastname}`.trim() : ''
          };
        });
        
        console.log('Enriched appointments:', enrichedAppointments);
        setHistories(enrichedAppointments);
        setError('');
      } catch (err) {
        console.error('Error loading appointment histories:', err);
        setError(err?.response?.data?.message || err.message || 'Failed to load appointment histories');
        setWarning('');
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, [userRole, user]);

  /**
   * Handles filter changes and updates the appointment list accordingly
   * @async
   * @param {string} newFilter - The new filter type ('all', 'patient', 'doctor')
   * @param {string} [id=''] - Optional ID for patient or doctor filtering
   */
  const handleFilterChange = async (newFilter, id = '') => {
    if (newFilter === filter && id === selectedId) return;

    try {
      setLoading(true);
      setFilter(newFilter);
      setSelectedId(id);

      let appointmentsData = [];
      console.log('Filtering appointments:', newFilter, id);
      
      if (newFilter === 'patient' && id) {
        appointmentsData = await getAppointmentsByPatient(id);
      } else if (newFilter === 'doctor' && id) {
        appointmentsData = await getAppointmentsByDoctor(id);
      } else {
        appointmentsData = await getAppointments();
      }

      console.log('Filtered appointments data:', appointmentsData);

      const normalizedAppointments = Array.isArray(appointmentsData) 
        ? appointmentsData.map(normalizeAppointment)
        : [];
      
      // Resolve patient and doctor names
      const enrichedAppointments = normalizedAppointments.map(appointment => {
        const patient = patients.find(p => (p.patientId ?? p.id)?.toString() === appointment.patientId?.toString());
        const doctor = doctors.find(d => (d.doctorid ?? d.id)?.toString() === appointment.doctorId?.toString());
        
        return {
          ...appointment,
          patientName: patient ? `${patient.firstName ?? patient.firstname} ${patient.lastName ?? patient.lastname}` : '',
          doctorName: doctor ? `Dr. ${doctor.firstname} ${doctor.lastname}` : ''
        };
      });
      
      setHistories(enrichedAppointments);
      setError('');
    } catch (err) {
      console.error('Error filtering appointments:', err);
      setError(err?.response?.data?.message || err.message || 'Failed to filter appointments');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Determines the Bootstrap variant for a given appointment status
   * @param {string} status - The appointment status
   * @returns {string} Bootstrap variant name
   */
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

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading appointments...</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2 className="mb-1">Appointment History</h2>
          <p className="text-muted">View and manage appointment records from /api/Appointment endpoints</p>
        </Col>
        {process.env.NODE_ENV === 'development' && (
          <Col md="auto">
            <div className="d-flex gap-2">
              <Button 
                variant="outline-info" 
                size="sm" 
                onClick={() => {
                  console.log('=== AppointmentHistory Debug Info ===');
                  console.log('User:', user);
                  console.log('User Role:', userRole);
                  console.log('Patient ID:', patientId);
                  console.log('Doctor ID:', doctorId);
                  console.log('Doctors:', doctors);
                  console.log('Patients:', patients);
                  console.log('Histories/Appointments:', histories);
                }}
              >
                Debug Info
              </Button>
              <Button 
                variant="outline-warning" 
                size="sm" 
                onClick={async () => {
                  const result = await debugPatientId();
                  if (result?.status === 'not_found' && result?.availablePatients?.length > 0) {
                    const firstPatient = result.availablePatients[0];
                    console.log('Attempting to fix patient ID with:', firstPatient.id);
                    const fixed = await fixPatientId(firstPatient.id);
                    if (fixed) {
                      alert(`Patient ID fixed! Using ${firstPatient.name} (ID: ${firstPatient.id}). Please refresh the page.`);
                    }
                  }
                }}
              >
                Fix Patient ID
              </Button>
            </div>
          </Col>
        )}
      </Row>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
      {warning && <Alert variant="warning" className="mb-4">{warning}</Alert>}

      {/* Filter Controls (Admin/Doctor only) */}
      {(userRole === 'admin' || userRole === 'doctor') && (
        <Card className="mb-4">
          <Card.Body>
            <Row className="align-items-end">
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Filter By</Form.Label>
                  <Form.Select 
                    value={filter} 
                    onChange={(e) => handleFilterChange(e.target.value)}
                  >
                    <option value="all">All Appointments</option>
                    <option value="patient">By Patient</option>
                    <option value="doctor">By Doctor</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              
              {filter === 'patient' && (
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Select Patient</Form.Label>
                    <Form.Select 
                      value={selectedId} 
                      onChange={(e) => handleFilterChange('patient', e.target.value)}
                    >
                      <option value="">Choose Patient...</option>
                      {patients.map(p => (
                        <option key={p.patientId ?? p.id} value={p.patientId ?? p.id}>
                          {p.firstName} {p.lastName} (ID: {p.patientId ?? p.id})
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
              )}
              
              {filter === 'doctor' && (
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Select Doctor</Form.Label>
                    <Form.Select 
                      value={selectedId} 
                      onChange={(e) => handleFilterChange('doctor', e.target.value)}
                    >
                      <option value="">Choose Doctor...</option>
                      {doctors.map(d => (
                        <option key={d.doctorid ?? d.id} value={d.doctorid ?? d.id}>
                          Dr. {d.firstname} {d.lastname} - {d.specialization}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
              )}
            </Row>
          </Card.Body>
        </Card>
      )}

      {/* Appointment Histories Table */}
      <Card>
        <Card.Header className="bg-primary text-white">
          <h5 className="mb-0">Appointment Records ({histories.length})</h5>
        </Card.Header>
        <Card.Body className="p-0">
          {histories.length > 0 ? (
            <Table responsive striped hover className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {histories.map((history, index) => (
                  <tr key={history.id ?? index}>
                    <td>{history.appointmentId ?? '-'}</td>
                    <td>
                      {history.appointmentDate 
                        ? new Date(history.appointmentDate).toLocaleDateString()
                        : '-'
                      }
                    </td>
                    <td>
                      {history.startTime && history.endTime 
                        ? `${history.startTime} - ${history.endTime}`
                        : '-'
                      }
                    </td>
                    <td>
                      {history.patientName || `Patient ID: ${history.patientId}`}
                    </td>
                    <td>
                      {history.doctorName || `Doctor ID: ${history.doctorId}`}
                    </td>
                    <td>
                      <Badge bg={getStatusVariant(history.status)}>
                        {history.status}
                      </Badge>
                    </td>
                    <td>
                      <small>{history.notes || '-'}</small>
                    </td>
                    <td>
                      <small>
                        {history.createdAt 
                          ? new Date(history.createdAt).toLocaleDateString()
                          : '-'
                        }
                      </small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <div className="text-center py-5">
              <p className="text-muted">No appointment histories found.</p>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}
