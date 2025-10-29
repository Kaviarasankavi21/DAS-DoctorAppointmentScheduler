// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Application - DTO
// File         : DoctorAvailabilitydto.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the Data Transfer Object (DTO) representing a doctor's availability schedule. 
//                Used for transferring data between layers without exposing domain entities directly.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAS.Application.DTO
{
    /// <summary>
    /// Represents the availability details of a doctor for a specific date and time range.
    /// </summary>
    public class DoctorAvailabilitydto
    {
        /// <summary>
        /// Gets or sets the unique identifier for the doctor's availability record.
        /// </summary>
        public int Availabilityid { get; set; }

        /// <summary>
        /// Gets or sets the unique identifier of the doctor whose availability is being recorded.
        /// </summary>
        public int? Doctorid { get; set; }

        /// <summary>
        /// Gets or sets the date on which the doctor is available.
        /// </summary>
        public DateOnly AvailableDate { get; set; }

        /// <summary>
        /// Gets or sets the starting time of the doctor’s available slot.
        /// </summary>
        public TimeOnly StartTime { get; set; }

        /// <summary>
        /// Gets or sets the ending time of the doctor’s available slot.
        /// </summary>
        public TimeOnly EndTime { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether the doctor is available on the given date and time.
        /// </summary>
        public bool? IsAvailable { get; set; }
    }
}
