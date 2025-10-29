// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Application - DTO
// File         : AppointmentHistorydto.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the Data Transfer Object (DTO) for appointment history records,
//                capturing historical actions and remarks related to appointments.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAS.Application.DTO
{
    /// <summary>
    /// Represents the history of an appointment, storing details of actions taken and remarks.
    /// </summary>
    public class AppointmentHistorydto
    {
        /// <summary>
        /// Gets or sets the unique identifier for the appointment history record.
        /// </summary>
        public int Historyid { get; set; }

        /// <summary>
        /// Gets or sets the identifier of the related appointment.
        /// </summary>
        public int? Appointmentid { get; set; }

        /// <summary>
        /// Gets or sets the action performed on the appointment 
        /// (e.g., Created, Updated, Cancelled, Completed).
        /// </summary>
        public string? Action { get; set; }

        /// <summary>
        /// Gets or sets the date and time when the action occurred.
        /// </summary>
        public DateTime? ActionDate { get; set; }

        /// <summary>
        /// Gets or sets any remarks or notes related to the appointment action.
        /// </summary>
        public string? Remarks { get; set; }
    }
}
