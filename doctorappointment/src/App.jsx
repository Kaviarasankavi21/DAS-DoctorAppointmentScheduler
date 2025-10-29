/**
 * @file App.jsx
 * @description Main application component that sets up routing and layout for the Doctor Appointment System.
 * @author Kaviarasan K (Developer, Bosco Soft Tech)
 * @created 20-Oct-2025
 * @lastModified 28-Oct-2025
 */

import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";

// Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Core Components
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";

// Page Components
import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import DoctorDetails from "./pages/DoctorDetails";
import Patients from "./pages/Patients";
import BookAppointment from "./pages/BookAppointment";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AppointmentHistory from "./pages/AppointmentHistory";
import MyAppointments from "./pages/MyAppointments";

/**
 * AppShell Component
 * @description Main layout component that handles routing and page structure.
 * Manages the visibility of Navbar and Footer based on the current route.
 * All protected routes are wrapped with authentication and authorization checks.
 * 
 * @returns {JSX.Element} The main application layout with routing configuration
 */
function AppShell() {
  const location = useLocation();

  /**
   * Determines whether to hide the Navbar and Footer based on the current route
   * @type {boolean}
   */
  const hideNavbarFooter = [
    "/login", 
    "/register", 
    "/admin", 
    "/patient", 
    "/my-appointments"
  ].includes(location.pathname);

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Conditionally render Navbar based on route */}
      {!hideNavbarFooter && <Navbar />}

      <main className="flex-fill">
        <Routes>
          {/* ====== PUBLIC ROUTES ====== */}
          
          {/* Root redirect to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Public informational pages */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Authentication pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ====== PROTECTED ROUTES ====== */}
          
          {/* Common protected routes */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          {/* Doctor listing and details */}
          <Route
            path="/doctors"
            element={
              <ProtectedRoute>
                <Doctors />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctors/:id"
            element={
              <ProtectedRoute>
                <DoctorDetails />
              </ProtectedRoute>
            }
          />

          {/* Patient management (Admin/Doctor only) */}
          <Route
            path="/patients"
            element={
              <ProtectedRoute roles={["admin", "doctor"]}>
                <Patients />
              </ProtectedRoute>
            }
          />

          {/* Appointment booking (Patient only) */}
          <Route
            path="/book"
            element={
              <ProtectedRoute roles={["patient"]}>
                <BookAppointment />
              </ProtectedRoute>
            }
          />

          {/* ====== ROLE-BASED DASHBOARDS ====== */}
          
          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Doctor Dashboard */}
          <Route
            path="/doctor"
            element={
              <ProtectedRoute roles={["doctor"]}>
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Patient Dashboard */}
          <Route
            path="/patient"
            element={
              <ProtectedRoute roles={["patient"]}>
                <PatientDashboard />
              </ProtectedRoute>
            }
          />

          {/* Patient Appointments */}
          <Route
            path="/my-appointments"
            element={
              <ProtectedRoute roles={["patient"]}>
                <MyAppointments />
              </ProtectedRoute>
            }
          />

          {/* ====== FALLBACK ROUTE ====== */}
          <Route 
            path="*" 
            element={
              <div className="container">
                <h3 className="text-center mt-5 text-danger">
                  404 - Page Not Found
                </h3>
              </div>
            } 
          />
        </Routes>
      </main>

      {!hideNavbarFooter && <Footer />}
    </div>
  );
}

/**
 * Main App Component
 * @description Root component that wraps the application with essential providers:
 * - BrowserRouter: Enables client-side routing
 * - ErrorBoundary: Catches and handles runtime errors
 * - AppShell: Main application layout and routing
 * 
 * @returns {JSX.Element} The root application component
 */
function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <AppShell />
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
