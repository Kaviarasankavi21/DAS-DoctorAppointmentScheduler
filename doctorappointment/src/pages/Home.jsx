// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : Home.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 20-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Home/Landing page component showcasing hospital services and features.
// ====================================================================================================

/**
 * Home Component
 * -------------------------------------------------------------------------
 * The main landing page of the application that serves as the entry point for users.
 * Features include:
 * - Hero section with call-to-action buttons
 * - Department highlights
 * - Key features overview
 * - Testimonial section
 * 
 * Designed to be visually appealing and guide users to key actions like finding
 * doctors or booking appointments.
 * 
 * @component
 * @returns {JSX.Element} Rendered home page interface
 */

import React from 'react';

// Department data for the highlights section
const DEPARTMENTS = [
  {
    title: 'Cardiology',
    description: 'Comprehensive cardiac care and diagnostics.'
  },
  {
    title: 'Orthopedics',
    description: 'Joint replacements and sports medicine.'
  },
  {
    title: 'Neurology',
    description: 'Advanced neuro care and rehab.'
  },
  {
    title: 'Pediatrics',
    description: 'Child health and vaccinations.'
  }
];

// Features data for the features section
const FEATURES = [
  {
    title: 'Trusted Experts',
    description: 'Renowned doctors across 50+ specialties.'
  },
  {
    title: 'Advanced Facilities',
    description: 'Modern ICUs, OT, labs and imaging.'
  },
  {
    title: 'Patient First',
    description: 'Personalized care with empathy and respect.'
  }
];

/**
 * Home Component
 * Renders the main landing page of the application
 * @returns {JSX.Element} Rendered home page interface
 */
/**
 * Home Component
 * Renders the main landing page of the application with multiple sections
 * including hero, departments, features, and testimonials.
 * 
 * @returns {JSX.Element} Rendered home page interface
 */
export default function Home() {
  // ==============================
  // Constants & Variables
  // ==============================
  
  // Hero section statistics
  const stats = [
    { value: '24x7', label: 'Emergency' },
    { value: '50+', label: 'Specialties' },
    { value: '100K+', label: 'Patients Served' }
  ];

  // ==============================
  // Render
  // ==============================
  
  return (
    <>
      {/* Hero Section */}
      <header className="py-5" style={{background:"linear-gradient(180deg,#f8f9fb 0%, #ffffff 100%)"}}>
        <div className="container">
          <div className="row align-items-center g-4">  
            <div className="col-lg-7">
              <h1 className="display-5 fw-bold mb-3 text-start">Compassionate, World‑Class Care</h1>
              <p className="lead text-muted mb-4 text-start">Multispecialty hospital with advanced diagnostics, expert clinicians, and seamless appointments.</p>
              <div className="d-flex gap-2">
                <a className="btn btn-primary btn-lg" href="/doctors">Find a Doctor</a>
                <a className="btn btn-outline-secondary btn-lg" href="/book">Book Appointment</a>
                <a className="btn btn-light btn-lg" href="/contact">Contact Us</a>
              </div>
              <div className="d-flex gap-4 mt-4 text-start">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="h3 mb-0">{stat.value}</div>
                    <div className="muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-5 text-center">
              <img alt="Hospital" className="img-fluid rounded shadow-soft" style={{maxWidth: 520}}
                   src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1280&auto=format&fit=crop" />
            </div>
          </div>
        </div>
      </header>

      <section className="container py-5">
        <div className="row g-4">
          {DEPARTMENTS.map((department, index) => (
            <div key={index} className="col-6 col-md-3">
              <div className="card card-pro h-100">
                <div className="card-body">
                  <span className="badge badge-soft-primary mb-2">Department</span>
                  <h6 className="mb-1">{department.title}</h6>
                  <div className="small muted">{department.description}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-light py-5 border-top border-bottom">
        <div className="container">
          <div className="row g-4">
            {FEATURES.map((feature, index) => (
              <div key={index} className="col-md-4">
                <div className="card h-100 shadow-soft">
                  <div className="card-body">
                    <h5 className="mb-2">{feature.title}</h5>
                    <div className="muted">{feature.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <h3 className="mb-3 text-start">What our patients say</h3>
            <div className="card shadow-soft text-start">
              <div className="card-body">
                <p className="mb-2">“The doctors were attentive and the process to book appointments was smooth. Highly recommended.”</p>
                <div className="small muted">— A grateful patient</div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 text-start">
            <h3 className="mb-3">Need help choosing a specialist?</h3>
            <p className="muted">Our care team can guide you to the right department and doctor.</p>
            <a className="btn btn-primary" href="/doctors">Browse Doctors</a>
          </div>
        </div>
      </section>
    </>
  );
}
