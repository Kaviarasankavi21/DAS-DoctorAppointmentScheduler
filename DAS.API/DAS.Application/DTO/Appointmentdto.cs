// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Application - DTO
// File         : Appointmentdto.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the Data Transfer Object (DTO) for appointments, 
//                encapsulating details such as doctor, patient, schedule, status, and notes.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAS.Application.DTO
{
    /// <summary>
    /// Represents an appointment between a doctor and a patient, including schedule and status details.
    /// </summary>
    public class Appointmentdto
    {
        /// <summary>
        /// Gets or sets the unique identifier of the appointment.
        /// </summary>
        public int Appointmentid { get; set; }

        /// <summary>
        /// Gets or sets the identifier of the doctor associated with this appointment.
        /// </summary>
        public int? Doctorid { get; set; }

        /// <summary>
        /// Gets or sets the identifier of the patient associated with this appointment.
        /// </summary>
        public int? Patientid { get; set; }

        /// <summary>
        /// Gets or sets the date of the appointment.
        /// </summary>
        public DateOnly AppointmentDate { get; set; }

        /// <summary>
        /// Gets or sets the start time of the appointment.
        /// </summary>
        public TimeOnly StartTime { get; set; }

        /// <summary>
        /// Gets or sets the end time of the appointment.
        /// </summary>
        public TimeOnly EndTime { get; set; }

        /// <summary>
        /// Gets or sets the current status of the appointment 
        /// (e.g., Scheduled, Completed, Cancelled, Pending).
        /// </summary>
        public string? Status { get; set; }

        // public DateTime? CreatedAt { get; set; } // Commented out - column doesn't exist in DB
        // public DateTime? UpdatedAt { get; set; } // Commented out - column doesn't exist in DB

        /// <summary>
        /// Gets or sets additional notes or remarks related to the appointment.
        /// </summary>
        public string? Notes { get; set; }
    }
}
