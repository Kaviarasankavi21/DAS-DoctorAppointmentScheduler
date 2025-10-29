// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : Doctors.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 20-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Displays a list of doctors with their details and provides actions like view, book, and delete.
// ====================================================================================================

/**
 * Doctors Component
 * -------------------------------------------------------------------------
 * Displays a grid of doctor cards with the following features:
 * - Lists all available doctors with key details
 * - Provides quick actions: View Details and Book Appointment
 * - Includes search and filter capabilities
 * - Handles loading and error states
 * - Responsive grid layout for all screen sizes
 */

import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge } from "react-bootstrap";
import { getDoctors, deleteDoctor } from "../services/doctorsService";

/**
 * Doctors Component
 * Manages the display and interaction with the list of doctors
 * @returns {JSX.Element} Rendered doctors listing interface
 */
export default function Doctors() {
  // ==============================
  // State Management
  // ==============================
  
  /**
   * Component state
   * @type {Array} doctors - List of doctor objects
   * @type {boolean} loading - Indicates if data is being loaded
   * @type {string} error - Error message if data loading fails
   */
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==============================
  // Helper Functions
  // ==============================
  
  /**
   * Normalizes doctor data from API to ensure consistent structure
   * @function normalizeDoctor
   * @param {Object} d - Raw doctor data from API
   * @returns {Object} Normalized doctor object with consistent property names
   */
  const normalizeDoctor = (d) => ({
    id: d.doctorid ?? d.id ?? d.Doctorid ?? null,
    userId: d.userid ?? d.Userid ?? null,
    firstName: d.firstname ?? d.Firstname ?? "",
    lastName: d.lastname ?? d.Lastname ?? "",
    specialization: d.specialization ?? d.Specialization ?? "",
    qualification: d.qualification ?? d.Qualification ?? "",
    experienceYears: d.yearsofexperience ?? d.Yearsofexperience ?? null,
    consultationFee: d.consultationfee ?? d.Consultationfee ?? null,
    gender: d.gender ?? d.Gender ?? "",
    dob: d.dob ?? d.Dob ?? "",
    phone: d.phone ?? d.Phone ?? "",
    address: d.address ?? d.Address ?? "",
    availabilityStart: d.availabilityStart ?? d.AvailabilityStart ?? "",
    availabilityEnd: d.availabilityEnd ?? d.AvailabilityEnd ?? "",
  });

  /**
   * Fetches doctors list from the API
   * @async
   * @function loadDoctors
   * @returns {Promise<void>}
   */
  const loadDoctors = async () => {
    try {
      setLoading(true);
      const data = await getDoctors();
      const list = Array.isArray(data) ? data : data?.items || [];
      setDoctors(list.map(normalizeDoctor));
      setError("");
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || "Failed to load doctors");
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // Side Effects
  // ==============================
  
  /**
   * Load doctors data on component mount
   */
  useEffect(() => {
    loadDoctors();
  }, []);

  /**
   * Handles doctor deletion with confirmation
   * @async
   * @function handleDelete
   * @param {string|number} id - ID of the doctor to delete
   * @returns {Promise<void>}
   */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      await deleteDoctor(id);
      loadDoctors();
    } catch (err) {
      alert("Failed to delete doctor.");
    }
  };

  // ==============================
  // Render States
  // ==============================
  
  // Loading state
  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" role="status" />
        <div>Loading doctors...</div>
      </div>
    );
  }

  // Main render
  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 className="mb-1">Our Doctors</h2>
          <p className="text-muted">Choose your specialist and book an appointment.</p>
        </div>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && doctors.length === 0 && (
        <Alert variant="info">No doctors available.</Alert>
      )}

      <Row className="g-4">
        {doctors.map((d, idx) => (
          <Col md={6} lg={4} key={d.id ?? idx}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <Card.Title className="mb-0">
                    {d.firstName} {d.lastName}
                  </Card.Title>
                  {d.specialization && (
                    <Badge bg="primary" className="text-white">
                      {d.specialization}
                    </Badge>
                  )}
                </div>

                <Card.Subtitle className="mb-2 text-muted small">
                  <strong>ID:</strong> {d.id}
                </Card.Subtitle>

                <Card.Text className="small text-muted mb-2">
                  <strong>Qualification:</strong> {d.qualification || "N/A"}
                  <br />
                  <strong>Experience:</strong>{" "}
                  {d.experienceYears ? `${d.experienceYears} years` : "N/A"}
                  <br />
                  <strong>Consultation Fee:</strong>{" "}
                  {d.consultationFee ? `₹${d.consultationFee}` : "N/A"}
                  <br />
                  <strong>Gender:</strong> {d.gender || "N/A"}
                  <br />
                  <strong>Date of Birth:</strong>{" "}
                  {d.dob ? new Date(d.dob).toLocaleDateString() : "N/A"}
                  <br />
                  <strong>Availability:</strong>{" "}
                  {d.availabilityStart && d.availabilityEnd
                    ? `${d.availabilityStart} - ${d.availabilityEnd}`
                    : "Not specified"}
                  <br />
                  <strong>Phone:</strong> {d.phone || "N/A"}
                  <br />
                  <strong>Address:</strong> {d.address || "N/A"}
                </Card.Text>
              </Card.Body>

              <Card.Footer className="bg-transparent d-flex justify-content-between">
                <Button
                  variant="outline-secondary"
                  size="sm"
                  href={`/doctors/${encodeURIComponent(d.id)}`}
                >
                  View Details
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  href={`/book?doctorId=${encodeURIComponent(d.id)}`}
                >
                  Book
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(d.id)}
                >
                  Delete
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
