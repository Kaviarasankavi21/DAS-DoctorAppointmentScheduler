// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Frontend - React Component
// File         : About.jsx
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Displays an informational section about the Doctor Appointment Scheduler system,
//                highlighting the platform’s goal of providing efficient and compassionate care.
// ====================================================================================================

/**
 * About Component
 * -----------------------------------------------------------------------------
 * This functional component displays the “About Us” page content of the
 * Doctor Appointment Scheduler. It focuses on communicating the platform's
 * mission and service values to users.
 */
export default function About() {
  return (
    <div className="container py-5">
      {/* Page Heading */}
      <h2 className="mb-3">About Us</h2>

      {/* Description Paragraph */}
      <p>
        We provide compassionate care and modern scheduling so patients can focus on recovery,
        not logistics.
      </p>
    </div>
  );
}
