// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : BookAppointment.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 20-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Handles the appointment booking process, including form handling, validation,
//                and submission to the backend API.
// ====================================================================================================

/**
 * Book Appointment Component
 * -------------------------------------------------------------------------
 * Provides a form for patients to book appointments with doctors.
 * Features include:
 * - Doctor selection from available practitioners
 * - Date and time slot selection with validation
 * - Real-time form validation
 * - Error handling and user feedback
 * - Responsive form layout
 *
 * Integrates with doctorsService and appointmentsService for data operations.
 */

import { useEffect, useState, useMemo } from "react";
import { Container, Row, Col, Form, Button, Alert, Card, Spinner } from "react-bootstrap";
import { getDoctors } from "../services/doctorsService";
import { bookAppointment } from "../services/appointmentsService";
import { getStoredUser } from "../services/authService";

/**
 * BookAppointment Component
 * Handles the appointment booking form and submission process
 * @returns {JSX.Element} Rendered appointment booking form
 */
export default function BookAppointment() {
  // ==============================
  // Component State Management
  // ==============================

  /**
   * Core data states for managing application data
   * @type {Array} doctors - List of available doctors
   * @type {boolean} loading - Loading state for doctors list
   * @type {boolean} submitting - Form submission state
   * @type {string} message - Status/error messages
   * @type {Object|null} created - Created appointment data
   */
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [created, setCreated] = useState(null);

  /**
   * Form state for appointment booking
   * @type {Object} form - Contains form field values
   * @property {string} Doctorid - ID of the selected doctor
   * @property {string} AppointmentDate - Selected appointment date
   * @property {string} StartTime - Appointment start time
   * @property {string} EndTime - Appointment end time
   * @property {string} Notes - Additional notes for the appointment
   */
  const [form, setForm] = useState({
    Doctorid: "",
    AppointmentDate: "",
    StartTime: "",
    EndTime: "",
    Notes: ""
  });

  // Get current user and extract patient ID with fallbacks for different user object structures
  const user = getStoredUser();
  const patientId = user?.patientId ?? user?.Patientid ?? user?.PatientId ?? user?.Userid ?? user?.id;

  /**
   * Normalizes time string to HH:mm:ss format
   * @function normTime
   * @param {string} t - Time string to normalize
   * @returns {string} Normalized time string in HH:mm:ss format or empty string if invalid
   * @private
   */
  const normTime = (t) => {
    // Validate input is a string
    if (typeof t !== 'string' || !t.trim()) {
      console.warn('normTime: Invalid time input:', t);
      return '';
    }

    // Check if it's already in HH:mm:ss format (8 characters)
    if (t.length === 8 && t.includes(':')) {
      return t;
    }

    // Check if it's in HH:mm format (5 characters) and add seconds
    if (t.length === 5 && t.includes(':')) {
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
   * Fetches list of available doctors on component mount
   * Handles both array and paginated responses
   * @async
   * @function fetchDoctors
   */
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const doctorsData = await getDoctors();
        // Handle both array and paginated responses
        const list = Array.isArray(doctorsData) ? doctorsData : doctorsData?.items || [];
        setDoctors(list);
      } catch (err) {
        console.error('Error fetching doctors:', err);
        setMessage("Failed to load doctors. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchDoctors();
  }, []);

  /**
   * Handles form input changes
   * @function onChange
   * @param {Object} e - The change event
   */
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Handles form submission
   * @async
   * @function onSubmit
   * @param {Event} e - Form submission event
   */
  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    setCreated(null);

    // Validate patient ID
    if (!patientId) {
      setMessage("Patient not found. Please login as a patient.");
      setSubmitting(false);
      return;
    }
    if (!form.Doctorid || !form.AppointmentDate || !form.StartTime || !form.EndTime) {
      setMessage("Please fill all required fields.");
      setSubmitting(false);
      return;
    }

    if (form.StartTime >= form.EndTime) {
      setMessage("End time must be after start time.");
      setSubmitting(false);
      return;
    }

    try {
      const startTime = normTime(form.StartTime);
      const endTime = normTime(form.EndTime);

      // Validate normalized times
      if (!startTime || !endTime) {
        setMessage("Please enter valid start and end times.");
        setSubmitting(false);
        return;
      }

      if (startTime >= endTime) {
        setMessage("End time must be after start time.");
        setSubmitting(false);
        return;
      }

      const payload = {
        Doctorid: form.Doctorid,
        Patientid: patientId,
        AppointmentDate: form.AppointmentDate,
        StartTime: startTime,
        EndTime: endTime,
        Status: 'Pending',
        Notes: form.Notes || "",
      };
      const data = await bookAppointment(payload);
      setCreated(data);
      setMessage("Appointment booked successfully!");
      setForm({ Doctorid: "", AppointmentDate: "", StartTime: "", EndTime: "", Notes: "" });
    } catch (err) {
      console.error('Booking error:', err);
      // Handle both axios errors and regular JavaScript errors
      const errorMessage = err?.response?.data?.message || err?.message || 'Failed to book appointment.';
      setMessage(errorMessage);

      // If it's a mock response, show success
      if (err?.mock) {
        setCreated(err);
        setMessage('Appointment booked successfully (using mock data - backend not available)');
      }
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Memoized selected doctor details
   * @type {Object|null} Contains name and specialization of selected doctor
   */
  const selectedDoctor = useMemo(() => {
    const doc = doctors.find(
      (d) => (d.doctorid ?? d.id)?.toString() === form.Doctorid?.toString()
    );
    if (!doc) return null;
    return {
      name: `${doc.firstname ?? ""} ${doc.lastname ?? ""}`.trim(),
      spec: doc.specialization ?? "",
    };
  }, [form.Doctorid, doctors]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <div>Loading doctors...</div>
      </div>
    );
  }

  return (
    <Container className="py-5">
      <h2>Book Appointment</h2>
      {message && <Alert variant={created ? "success" : "danger"}>{message}</Alert>}

      {selectedDoctor && (
        <Alert variant="secondary">
          Selected Doctor: {selectedDoctor.name} {selectedDoctor.spec && `(${selectedDoctor.spec})`}
        </Alert>
      )}

      <Form onSubmit={onSubmit}>
        <Row className="g-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Doctor</Form.Label>
              <Form.Select name="Doctorid" value={form.Doctorid} onChange={onChange} required>
                <option value="">Select Doctor</option>
                {doctors.map((d) => {
                  const id = d.doctorid ?? d.id;
                  const name = `${d.firstname ?? ""} ${d.lastname ?? ""}`.trim();
                  const spec = d.specialization ?? "";
                  return (
                    <option key={id} value={id}>
                      {name} {spec && `- ${spec}`}
                    </option>
                  );
                })}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group>
              <Form.Label>Date</Form.Label>
              <Form.Control type="date" name="AppointmentDate" value={form.AppointmentDate} onChange={onChange} required />
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group>
              <Form.Label>Start Time</Form.Label>
              <Form.Control type="time" name="StartTime" value={form.StartTime} onChange={onChange} required />
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group>
              <Form.Label>End Time</Form.Label>
              <Form.Control type="time" name="EndTime" value={form.EndTime} onChange={onChange} required />
            </Form.Group>
          </Col>

          <Col md={12}>
            <Form.Group>
              <Form.Label>Notes</Form.Label>
              <Form.Control as="textarea" rows={3} name="Notes" value={form.Notes} onChange={onChange} />
            </Form.Group>
          </Col>

          <Col md={12}>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Booking..." : "Submit Appointment"}
            </Button>
          </Col>
        </Row>
      </Form>

      {created && (
        <Card className={`mt-4 ${created.mock ? 'border-warning' : 'border-success'}`}>
          <Card.Body>
            <Card.Title>
              {created.mock ? 'Booking Confirmed (Mock Data) 🎭' : 'Booking Confirmed 🎉'}
            </Card.Title>
            <div>Appointment ID: {created.appointmentid ?? created.id ?? 'N/A'}</div>
            <div>Doctor: {selectedDoctor?.name ?? created.Doctorid ?? 'N/A'}</div>
            <div>Date: {created.appointmentDate ?? created.AppointmentDate ?? form.AppointmentDate}</div>
            <div>Start: {created.startTime ?? created.StartTime ?? form.StartTime}</div>
            <div>End: {created.endTime ?? created.EndTime ?? form.EndTime}</div>
            <div>Notes: {created.notes ?? created.Notes ?? (form.Notes || '-')}</div>
            {created.mock && (
              <div className="mt-2">
                <small className="text-muted">
                  <i className="fas fa-info-circle me-1"></i>
                  This appointment was created with mock data because the backend server is not available.
                  To use real data, please start the .NET API server.
                </small>
              </div>
            )}
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}
