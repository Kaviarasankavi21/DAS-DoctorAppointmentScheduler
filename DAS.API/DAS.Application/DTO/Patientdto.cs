// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Application - DTO
// File         : Patientdto.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the Data Transfer Object (DTO) for handling patient information within 
//                the application. Used to transfer patient data between service and presentation 
//                layers without exposing domain entities directly.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAS.Application.DTO
{
    /// <summary>
    /// Represents the patient details used for data transfer between layers.
    /// </summary>
    public class Patientdto
    {
        /// <summary>
        /// Gets or sets the unique identifier for the patient.
        /// </summary>
        public int Patientid { get; set; }

        /// <summary>
        /// Gets or sets the user ID linked to this patient record.
        /// </summary>
        public int? Userid { get; set; }

        /// <summary>
        /// Gets or sets the patient's first name.
        /// </summary>
        public string? FirstName { get; set; }

        /// <summary>
        /// Gets or sets the patient's last name.
        /// </summary>
        public string? LastName { get; set; }

        /// <summary>
        /// Gets or sets the patient's gender.
        /// </summary>
        public string? Gender { get; set; }

        // public DateOnly? Dob { get; set; } // Commented out - column doesn't exist in database

        /// <summary>
        /// Gets or sets the patient's contact phone number.
        /// </summary>
        public string? Phone { get; set; }

        /// <summary>
        /// Gets or sets the address of the patient.
        /// </summary>
        public string? Address { get; set; }

        /// <summary>
        /// Gets or sets the blood group of the patient (e.g., A+, B-, O+).
        /// </summary>
        public string? BloodGroup { get; set; }

        /// <summary>
        /// Gets or sets the emergency contact number for the patient.
        /// </summary>
        public string? EmergencyContact { get; set; }
    }
}
