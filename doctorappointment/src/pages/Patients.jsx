// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : Patients.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 20-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Patients management interface for viewing and managing patient records and appointments.
// ====================================================================================================

/**
 * Patients Component
 * -------------------------------------------------------------------------
 * Provides a comprehensive interface for healthcare providers to:
 * - View and search patient records
 * - Access detailed patient information
 * - Review patient appointment history
 * - Manage patient data
 * 
 * Features include advanced search, filtering, and detailed patient views.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Spinner, Alert, Badge, Modal, Form, InputGroup } from 'react-bootstrap';
import { getPatients, getPatient } from '../services/patientsService';
import { getAppointmentsByPatient } from '../services/appointmentsService';

/**
 * Patients Component
 * Manages the display and interaction with patient records
 * @returns {JSX.Element} Rendered patients management interface
 */
export default function Patients() {
  // ==============================
  // State Management
  // ==============================
  
  /**
   * Core data states
   * @type {Array} patients - List of all patients
   * @type {boolean} loading - Indicates if patient data is being loaded
   * @type {string} error - Error message if data loading fails
   * @type {string} searchTerm - Current search term for filtering patients
   * @type {Object|null} selectedPatient - Currently selected patient details
   * @type {Array} patientAppointments - Appointments for the selected patient
   * @type {boolean} showDetailsModal - Controls visibility of patient details modal
   * @type {boolean} detailsLoading - Indicates if patient details are being loaded
   */
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientAppointments, setPatientAppointments] = useState([]);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // ==============================
  // Helper Functions
  // ==============================
  
  /**
   * Normalizes patient data from API to ensure consistent structure
   * @function normalizePatient
   * @param {Object} p - Raw patient data from API
   * @returns {Object} Normalized patient object with consistent property names
   */
  const normalizePatient = (p) => {
    const firstName = p.Firstname ?? p.FirstName ?? p.firstName ?? p.GivenName ?? p.name ?? '';
    const lastName = p.Lastname ?? p.LastName ?? p.lastName ?? p.Surname ?? '';
    return {
      id: p.Patientid ?? p.PatientId ?? p.id ?? p.ID ?? p.Id ?? p.patientId,
      firstName,
      lastName,
      fullName: (p.fullName ?? p.FullName) || `${firstName} ${lastName}`.trim(),
      email: p.Email ?? p.EmailId ?? p.email ?? p.emailId ?? null,
      phone: p.Phone ?? p.phone ?? p.phoneNumber ?? null,
      gender: p.Gender ?? p.gender ?? null,
      dob: p.Dob ?? p.dob ?? p.DateOfBirth ?? p.dateOfBirth ?? p.BirthDate ?? null,
      bloodGroup: p.BloodGroup ?? p.bloodGroup ?? p.BloodType ?? null,
      emergencyContact: p.EmergencyContact ?? p.emergencyContact ?? p.EmergencyPhone ?? null,
      address: p.Address ?? p.address ?? null,
      // Support both camelCase and PascalCase variations
      Firstname: p.Firstname,
      Lastname: p.Lastname,
      Email: p.Email,
      Phone: p.Phone,
      Gender: p.Gender,
      Dob: p.Dob,
      BloodGroup: p.BloodGroup,
      EmergencyContact: p.EmergencyContact,
      Address: p.Address,
      // Also support lowercase variations
      firstname: p.firstname,
      lastname: p.lastname,
      email: p.email,
      phone: p.phone,
      gender: p.gender,
      dob: p.dob,
      bloodGroup: p.bloodGroup,
      emergencyContact: p.emergencyContact,
      address: p.address,
    };
  };

  /**
   * Loads detailed information and appointments for a specific patient
   * @async
   * @function loadPatientDetails
   * @param {string|number} patientId - ID of the patient to load
   */
  const loadPatientDetails = async (patientId) => {
    try {
      setDetailsLoading(true);
      const [patientData, appointmentsData] = await Promise.all([
        getPatient(patientId).catch(() => null),
        getAppointmentsByPatient(patientId).catch(() => [])
      ]);
      
      setSelectedPatient(patientData ? normalizePatient(patientData) : null);
      setPatientAppointments(Array.isArray(appointmentsData) ? appointmentsData : []);
      setShowDetailsModal(true);
    } catch (e) {
      setError('Failed to load patient details');
    } finally {
      setDetailsLoading(false);
    }
  };

  // ==============================
  // Side Effects
  // ==============================
  
  /**
   * Fetches and loads the list of patients on component mount
   */
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await getPatients();
        const list = Array.isArray(data) ? data : (data?.items || []);
        setPatients(list.map(normalizePatient));
      } catch (e) {
        setError(e?.response?.data?.message || e.message || 'Failed to load patients');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  /**
   * Filters patients based on search term across multiple fields
   * @function filteredPatients
   * @type {Array}
   */
  const filteredPatients = useMemo(() => {
    if (!searchTerm) return patients;
    const term = searchTerm.toLowerCase();
    return patients.filter(p => 
      p.fullName?.toLowerCase().includes(term) ||
      p.firstName?.toLowerCase().includes(term) ||
      p.lastName?.toLowerCase().includes(term) ||
      p.email?.toLowerCase().includes(term) ||
      (p.phone || '').toString().includes(term) ||
      p.id?.toString().includes(term) ||
      (p.dob || p.Dob || '').toString().toLowerCase().includes(term) ||
      (p.bloodGroup || p.BloodGroup || '').toLowerCase().includes(term) ||
      (p.emergencyContact || p.EmergencyContact || '').toString().includes(term) ||
      (p.address || p.Address || '').toLowerCase().includes(term)
    );
  }, [patients, searchTerm]);

  // ==============================
  // Render States
  // ==============================
  
  // Loading state
  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading patients...</p>
      </Container>
    );
  }

  // Main render
  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2 className="mb-1">Patients Management</h2>
          <p className="text-muted">View and manage patient information and appointments.</p>
        </Col>
      </Row>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      {/* Search and Stats */}
      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text>🔍</InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search patients by name, email, phone, ID, DOB, blood group, emergency contact, or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={6} className="text-end">
          <div className="d-flex justify-content-end gap-3">
            <div className="text-center">
              <h5 className="mb-0 text-primary">{patients.length}</h5>
              <small className="text-muted">Total Patients</small>
            </div>
            <div className="text-center">
              <h5 className="mb-0 text-success">{filteredPatients.length}</h5>
              <small className="text-muted">Filtered Results</small>
            </div>
          </div>
        </Col>
      </Row>

      {/* Patients Table */}
      <Card>
        <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Patients List ({filteredPatients.length})</h5>
          <Button variant="light" size="sm">Add New Patient</Button>
        </Card.Header>
        <Card.Body className="p-0">
          {filteredPatients.length > 0 ? (
            <Table responsive striped hover className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Gender</th>
                  <th>DOB</th>
                  <th>Blood Group</th>
                  <th>Emergency Contact</th>
                  <th>Address</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient, idx) => (
                  <tr key={patient.id ?? `pat-${idx}`}>
                    <td>{patient.id ?? '-'}</td>
                    <td>
                      <div>
                        <strong>{patient.fullName || '-'}</strong>
                        {patient.firstName && patient.lastName && (
                          <div className="small text-muted">
                            {patient.firstName || patient.Firstname} {patient.lastName || patient.Lastname}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>{patient.email || patient.Email || '-'}</td>
                    <td>{patient.phone || patient.Phone || '-'}</td>
                    <td>
                      {(patient.gender || patient.Gender) ? (
                        <Badge bg={
                          (patient.gender || patient.Gender)?.toLowerCase() === 'male' ? 'primary' :
                          (patient.gender || patient.Gender)?.toLowerCase() === 'female' ? 'info' : 'secondary'
                        }>
                          {patient.gender || patient.Gender}
                        </Badge>
                      ) : '-'}
                    </td>
                    <td>
                      {(patient.dob || patient.Dob || patient.DateOfBirth)
                        ? new Date(patient.dob || patient.Dob || patient.DateOfBirth).toLocaleDateString()
                        : '-'}
                    </td>
                    <td>
                      {(patient.bloodGroup || patient.BloodGroup) ? (
                        <Badge bg="danger">{patient.bloodGroup || patient.BloodGroup}</Badge>
                      ) : '-'}
                    </td>
                    <td>{patient.emergencyContact || patient.EmergencyContact || '-'}</td>
                    <td>
                      <small className="text-muted">
                        {patient.address || patient.Address || 'No address'}
                      </small>
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => loadPatientDetails(patient.id)}
                          disabled={detailsLoading}
                        >
                          View Details
                        </Button>
                        <Button variant="outline-secondary" size="sm">Edit</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <div className="text-center py-5">
              <p className="text-muted">
                {searchTerm ? `No patients found matching "${searchTerm}"` : 'No patients found.'}
              </p>
              {searchTerm && (
                <Button variant="outline-secondary" onClick={() => setSearchTerm('')}>
                  Clear Search
                </Button>
              )}
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Patient Details Modal */}
      <Modal show={showDetailsModal} onHide={() => setShowDetailsModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Patient Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {detailsLoading ? (
            <div className="text-center py-4">
              <Spinner animation="border" variant="primary" />
              <p>Loading patient details...</p>
            </div>
          ) : selectedPatient ? (
            <div>
              <Row>
                <Col md={6}>
                  <Card className="mb-3">
                    <Card.Header>
                      <h6 className="mb-0">📋 Personal Information</h6>
                    </Card.Header>
                    <Card.Body>
                      <p><strong>🆔 Patient ID:</strong> {selectedPatient.id || 'N/A'}</p>
                      <p><strong>👤 Full Name:</strong> {selectedPatient.fullName || 'N/A'}</p>
                      <p><strong>📝 First Name:</strong> {selectedPatient.firstName || selectedPatient.Firstname || 'N/A'}</p>
                      <p><strong>📝 Last Name:</strong> {selectedPatient.lastName || selectedPatient.Lastname || 'N/A'}</p>
                      <p><strong>📧 Email:</strong> {selectedPatient.email || selectedPatient.Email || 'N/A'}</p>
                      <p><strong>📱 Phone:</strong> {selectedPatient.phone || selectedPatient.Phone || 'N/A'}</p>
                      <p><strong>⚧️ Gender:</strong>
                        {selectedPatient.gender || selectedPatient.Gender ? (
                          <Badge className="ms-2" bg={
                            (selectedPatient.gender || selectedPatient.Gender)?.toLowerCase() === 'male' ? 'primary' :
                            (selectedPatient.gender || selectedPatient.Gender)?.toLowerCase() === 'female' ? 'info' : 'secondary'
                          }>
                            {selectedPatient.gender || selectedPatient.Gender}
                          </Badge>
                        ) : 'N/A'}
                      </p>
                      <p><strong>📅 Date of Birth:</strong>
                        {selectedPatient.dob || selectedPatient.Dob || selectedPatient.DateOfBirth
                          ? new Date(selectedPatient.dob || selectedPatient.Dob || selectedPatient.DateOfBirth).toLocaleDateString()
                          : 'N/A'}
                      </p>
                      <p><strong>🏥 Address:</strong> {selectedPatient.address || selectedPatient.Address || 'N/A'}</p>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={6}>
                  <Card className="mb-3">
                    <Card.Header>
                      <h6 className="mb-0">🏥 Medical Information</h6>
                    </Card.Header>
                    <Card.Body>
                      <p><strong>🩸 Blood Group:</strong>
                        {selectedPatient.bloodGroup || selectedPatient.BloodGroup ? (
                          <Badge className="ms-2" bg="danger">
                            {selectedPatient.bloodGroup || selectedPatient.BloodGroup}
                          </Badge>
                        ) : 'N/A'}
                      </p>
                      <p><strong>🚨 Emergency Contact:</strong> {selectedPatient.emergencyContact || selectedPatient.EmergencyContact || 'N/A'}</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <Row>
                <Col>
                  <Card>
                    <Card.Header>
                      <h6 className="mb-0">📅 Appointments ({patientAppointments.length})</h6>
                    </Card.Header>
                    <Card.Body>
                      {patientAppointments.length > 0 ? (
                        <div className="max-height-300 overflow-auto">
                          {patientAppointments.map((appointment, index) => (
                            <div key={appointment.appointmentid ?? appointment.id ?? index} className="border-bottom pb-2 mb-2">
                              <div className="d-flex justify-content-between align-items-start">
                                <div>
                                  <strong>🆔 ID:</strong> {appointment.appointmentid ?? appointment.id}<br/>
                                  <strong>📅 Date:</strong> {appointment.appointmentDate ? new Date(appointment.appointmentDate).toLocaleDateString() : 'N/A'}<br/>
                                  <strong>🕐 Time:</strong> {appointment.startTime && appointment.endTime ? `${appointment.startTime} - ${appointment.endTime}` : 'N/A'}<br/>
                                  <strong>👨‍⚕️ Doctor ID:</strong> {appointment.doctorid || 'N/A'}
                                </div>
                                <Badge bg={
                                  appointment.status?.toLowerCase() === 'scheduled' ? 'primary' :
                                  appointment.status?.toLowerCase() === 'completed' ? 'success' :
                                  appointment.status?.toLowerCase() === 'cancelled' ? 'danger' : 'secondary'
                                }>
                                  {appointment.status || 'Unknown'}
                                </Badge>
                              </div>
                              {appointment.notes && (
                                <div className="mt-1">
                                  <small><strong>📝 Notes:</strong> {appointment.notes}</small>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted">No appointments found for this patient.</p>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </div>
          ) : (
            <Alert variant="warning">Patient details could not be loaded.</Alert>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetailsModal(false)}>
            Close
          </Button>
          {selectedPatient && (
            <Button variant="primary" href={`/book?patientId=${selectedPatient.id}`}>
              Book Appointment
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
