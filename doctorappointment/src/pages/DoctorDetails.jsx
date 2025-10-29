// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : DoctorDetails.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 20-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Displays detailed information about a doctor and their available appointment slots.
// ====================================================================================================

/**
 * DoctorDetails Component
 * -------------------------------------------------------------------------
 * Provides a comprehensive view of a doctor's profile including:
 * - Personal and professional information
 * - Contact details
 * - Available appointment slots
 * - Booking functionality
 * 
 * Integrates with doctorsService and appointmentsService for data fetching.
 */

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDoctor } from "../services/doctorsService";
import { getDoctorSlots } from "../services/appointmentsService";
import "./DoctorDetails.css";
import { Container, Row, Col, Card, Table, Button, Spinner, Alert, Badge, Breadcrumb } from "react-bootstrap";

/**
 * DoctorDetails Component
 * Manages the display and interaction with a doctor's detailed profile
 * @returns {JSX.Element} Rendered doctor details interface
 */
export default function DoctorDetails() {
  // ==============================
  // Hooks & State Management
  // ==============================
  
  /**
   * Router and state management
   * @type {Object} router - React Router hooks
   * @type {Object} doctor - Doctor's profile data
   * @type {Array} slots - Available appointment slots
   * @type {boolean} loading - Data loading state
   * @type {string} error - Error message
   */
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==============================
  // Side Effects
  // ==============================
  
  /**
   * Fetches doctor details and available slots on component mount
   * Handles loading states and error scenarios
   */
  useEffect(() => {
    const fetchDoctorAndSlots = async () => {
      if (!id) {
        setError("Invalid doctor ID.");
        setLoading(false);
        return;
      }

      try {
        // Fetch doctor details
        const doctorData = await getDoctor(id);
        setDoctor(doctorData);

        // Fetch available slots
        const slotsData = await getDoctorSlots(id);
        setSlots(slotsData);
      } catch (err) {
        console.error(err);
        setError("Failed to load doctor details or slots.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorAndSlots();
  }, [id]);

  /**
   * Handles navigation to booking page with selected slot
   * @function handleBook
   * @param {Object} slot - Selected appointment slot details
   */
  const handleBook = (slot) => {
    navigate("/book", { state: { doctorId: id, slot } });
  };

  /**
   * Handles navigation back to patient dashboard
   * @function handleBackToDashboard
   */
  const handleBackToDashboard = () => {
    navigate("/patient");
  };

  // ==============================
  // Render States
  // ==============================
  
  // Loading state
  if (loading)
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading doctor details...</p>
      </Container>
    );

  // Error state
  if (error)
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
        <Button variant="secondary" onClick={handleBackToDashboard} className="btn-modern">
          ← Back to Dashboard
        </Button>
      </Container>
    );

  // Main render
  return (
    <div className="doctor-details-wrapper">
      <Container className="py-4">
        {/* Navigation Breadcrumb */}
        <Row className="mb-4">
          <Col>
            <Breadcrumb className="breadcrumb-custom">
              <Breadcrumb.Item onClick={handleBackToDashboard} className="text-decoration-none">
                🏠 Patient Dashboard
              </Breadcrumb.Item>
              <Breadcrumb.Item active>👨‍⚕️ Doctor Details</Breadcrumb.Item>
            </Breadcrumb>
          </Col>
        </Row>
        {doctor ? (
          <>
            {/* Doctor Information Card */}
            <Card className="shadow-lg mb-4 border-0 rounded-4">
              <Card.Header className="doctor-profile-card py-3">
                <div className="d-flex align-items-center justify-content-between">
                  <h3 className="mb-0 d-flex align-items-center gap-2">
                    <span>👨‍⚕️</span>
                    Doctor Profile
                  </h3>
                  <Button
                    variant="light"
                    size="sm"
                    onClick={handleBackToDashboard}
                    className="d-flex align-items-center gap-2 btn-modern"
                  >
                    <span>←</span>
                    Back to Dashboard
                  </Button>
                </div>
              </Card.Header>
              <Card.Body className="p-4">
                <Row className="align-items-center">
                  <Col md={4} className="text-center mb-4 mb-md-0">
                    <div className="doctor-image-container">
                      <img
                        src={doctor.imageUrl || "/default-doctor.jpg"}
                        alt={`${doctor.firstname} ${doctor.lastname}`}
                        className="doctor-image rounded-circle shadow"
                        style={{ width: "180px", height: "180px", objectFit: "cover" }}
                        onError={(e) => {
                          e.target.src = "/default-doctor.jpg";
                        }}
                      />
                      <div className="availability-badge">
                        ⭐ Available for Consultation
                      </div>
                    </div>
                  </Col>

                  <Col md={8}>
                    <div className="doctor-info">
                      <h2 className="text-primary mb-3 fw-bold">
                        Dr. {doctor.firstname} {doctor.lastname}
                      </h2>

                      {doctor.specialization && (
                        <div className="mb-3">
                          <Badge bg="info" className="fs-6 px-3 py-2">
                            🏥 {doctor.specialization}
                          </Badge>
                        </div>
                      )}

                      <Row className="g-3">
                        <Col md={6}>
                          <div className="info-section">
                            <h5 className="text-muted mb-3">📋 Professional Details</h5>
                            <div className="mb-2">
                              <strong className="text-primary">Doctor ID:</strong>
                              <span className="ms-2">{doctor.doctorid || doctor.id || 'N/A'}</span>
                            </div>
                            <div className="mb-2">
                              <strong className="text-primary">Specialization:</strong>
                              <span className="ms-2">{doctor.specialization || 'General Medicine'}</span>
                            </div>
                            <div className="mb-2">
                              <strong className="text-primary">Qualification:</strong>
                              <span className="ms-2">{doctor.qualification || 'N/A'}</span>
                            </div>
                            <div className="mb-2">
                              <strong className="text-primary">Experience:</strong>
                              <span className="ms-2">{doctor.yearsofexperience || doctor.experienceYears || 0} years</span>
                            </div>
                            <div className="mb-2">
                              <strong className="text-success">Consultation Fee:</strong>
                              <span className="ms-2 fw-bold">₹{doctor.consultationfee?.toLocaleString() || 'N/A'}</span>
                            </div>
                          </div>
                        </Col>

                        <Col md={6}>
                          <div className="info-section">
                            <h5 className="text-muted mb-3">📞 Contact Information</h5>
                            <div className="mb-2">
                              <strong className="text-primary">Gender:</strong>
                              <span className="ms-2">{doctor.gender || 'N/A'}</span>
                            </div>
                            <div className="mb-2 contact-links">
                              <strong className="text-primary">Phone:</strong>
                              <span className="ms-2">
                                <a href={`tel:${doctor.phone}`} className="text-decoration-none">
                                  📞 {doctor.phone || 'N/A'}
                                </a>
                              </span>
                            </div>
                            <div className="mb-2 contact-links">
                              <strong className="text-primary">Email:</strong>
                              <span className="ms-2">
                                <a href={`mailto:${doctor.email || doctor.EmailId}`} className="text-decoration-none">
                                  ✉️ {doctor.email || doctor.EmailId || 'N/A'}
                                </a>
                              </span>
                            </div>
                            <div className="mb-2">
                              <strong className="text-primary">Address:</strong>
                              <span className="ms-2">{doctor.address || 'N/A'}</span>
                            </div>
                            <div className="mb-2">
                              <strong className="text-primary">Availability:</strong>
                              <span className="ms-2">
                                {doctor.availabilityStart && doctor.availabilityEnd
                                  ? `🕐 ${doctor.availabilityStart} - ${doctor.availabilityEnd}`
                                  : '⏰ Schedule varies'
                                }
                              </span>
                            </div>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Available Slots Section */}
            <Card className="shadow-sm border-0 rounded-4">
              <Card.Header className="bg-success text-white py-3">
                <div className="d-flex align-items-center justify-content-between">
                  <h4 className="mb-0 d-flex align-items-center gap-2">
                    <span>📅</span>
                    Available Appointment Slots
                  </h4>
                  <Badge bg="light" text="dark" className="fs-6 px-3 py-2">
                    {slots?.length || 0} slots available
                  </Badge>
                </div>
              </Card.Header>
              <Card.Body className="p-4">
                {slots && slots.length > 0 ? (
                  <Row className="g-3">
                    {slots.map((slot, index) => (
                      <Col md={6} lg={4} key={index}>
                        <Card className="h-100 border-0 shadow-sm slot-card">
                          <Card.Body className="text-center p-3">
                            <div className="slot-date mb-3">
                              <Badge bg="primary" className="fs-6 px-3 py-2 mb-2">
                                📅 {slot.appointmentDate || 'Date TBD'}
                              </Badge>
                            </div>
                            <div className="slot-time mb-3">
                              <div className="d-flex align-items-center justify-content-center gap-2 mb-1">
                                <span className="text-success">🕐</span>
                                <span className="fw-bold">Start: {slot.startTime || 'TBD'}</span>
                              </div>
                              <div className="d-flex align-items-center justify-content-center gap-2">
                                <span className="text-danger">🕐</span>
                                <span className="fw-bold">End: {slot.endTime || 'TBD'}</span>
                              </div>
                            </div>
                            <Button
                              variant="success"
                              size="sm"
                              onClick={() => handleBook(slot)}
                              className="w-100 btn-modern"
                            >
                              <span className="me-2">📅</span>
                              Book This Slot
                            </Button>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <div className="text-center py-5">
                    <div className="mb-3">
                      <span className="fs-1 text-muted">⏰</span>
                    </div>
                    <h5 className="text-muted mb-2">No Available Slots</h5>
                    <p className="text-muted mb-3">
                      This doctor doesn't have any available slots at the moment.
                    </p>
                    <div className="d-flex gap-2 justify-content-center">
                      <Button
                        variant="primary"
                        onClick={handleBackToDashboard}
                        className="btn-modern"
                      >
                        <span className="me-2">🏠</span>
                        Back to Dashboard
                      </Button>
                      <Button
                        variant="outline-primary"
                        onClick={() => navigate("/doctors")}
                      >
                        <span className="me-2">👨‍⚕️</span>
                        Browse Other Doctors
                      </Button>
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>

            {/* Quick Actions Section */}
            <Card className="shadow-sm border-0 rounded-4 mt-4">
              <Card.Header className="bg-info text-white py-3">
                <h5 className="mb-0 d-flex align-items-center gap-2">
                  <span>⚡</span>
                  Quick Actions
                </h5>
              </Card.Header>
              <Card.Body className="p-4">
                <Row className="g-3">
                  <Col md={4}>
                    <Button
                      variant="outline-primary"
                      size="lg"
                      onClick={() => navigate("/book", { state: { doctorId: id } })}
                      className="w-100 h-100 py-4 btn-modern quick-action-card"
                    >
                      <div className="text-center">
                        <div className="quick-action-icon">📅</div>
                        <div className="fw-bold">Book Appointment</div>
                        <small className="text-muted">Schedule with this doctor</small>
                      </div>
                    </Button>
                  </Col>
                  <Col md={4}>
                    <Button
                      variant="outline-success"
                      size="lg"
                      onClick={handleBackToDashboard}
                      className="w-100 h-100 py-4 btn-modern quick-action-card"
                    >
                      <div className="text-center">
                        <div className="quick-action-icon">🏠</div>
                        <div className="fw-bold">Back to Dashboard</div>
                        <small className="text-muted">Return to your appointments</small>
                      </div>
                    </Button>
                  </Col>
                  <Col md={4}>
                    <Button
                      variant="outline-info"
                      size="lg"
                      onClick={() => navigate("/doctors")}
                      className="w-100 h-100 py-4 btn-modern quick-action-card"
                    >
                      <div className="text-center">
                        <div className="quick-action-icon">👨‍⚕️</div>
                        <div className="fw-bold">Browse All Doctors</div>
                        <small className="text-muted">Find other specialists</small>
                      </div>
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </>
        ) : (
          <Card className="shadow-sm border-0 rounded-4">
            <Card.Body className="text-center py-5">
              <div className="mb-3">
                <span className="fs-1 text-muted">❌</span>
              </div>
              <h4 className="text-muted mb-2">Doctor Not Found</h4>
              <p className="text-muted mb-3">
                The doctor you're looking for could not be found or may no longer be available.
              </p>
              <div className="d-flex gap-2 justify-content-center">
                <Button
                  variant="primary"
                  onClick={handleBackToDashboard}
                  className="btn-modern"
                >
                  <span className="me-2">🏠</span>
                  Back to Dashboard
                </Button>
                <Button
                  variant="outline-primary"
                  onClick={() => navigate("/doctors")}
                >
                  <span className="me-2">👨‍⚕️</span>
                  Browse All Doctors
                </Button>
              </div>
            </Card.Body>
          </Card>
        )}
      </Container>
    </div>
  );
}
