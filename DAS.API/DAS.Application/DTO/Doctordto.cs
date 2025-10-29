// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Application - DTO
// File         : Doctordto.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the Data Transfer Object (DTO) for doctor information. 
//                This class is used to transfer doctor-related data between 
//                the service and presentation layers without directly exposing domain models.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAS.Application.DTO
{
    /// <summary>
    /// Represents a doctor and their professional details for data transfer across layers.
    /// </summary>
    public class Doctordto
    {
        /// <summary>
        /// Gets or sets the unique identifier for the doctor.
        /// </summary>
        public int Doctorid { get; set; }

        /// <summary>
        /// Gets or sets the user ID associated with this doctor.
        /// </summary>
        public int? Userid { get; set; }

        /// <summary>
        /// Gets or sets the doctor's first name.
        /// </summary>
        public string? Firstname { get; set; }

        /// <summary>
        /// Gets or sets the doctor's last name.
        /// </summary>
        public string? Lastname { get; set; }

        /// <summary>
        /// Gets or sets the doctor's area of specialization (e.g., Cardiology, Dermatology).
        /// </summary>
        public string? Specialization { get; set; }

        /// <summary>
        /// Gets or sets the academic qualifications of the doctor.
        /// </summary>
        public string? Qualification { get; set; }

        /// <summary>
        /// Gets or sets the total years of professional experience.
        /// </summary>
        public int? Yearsofexperience { get; set; }

        /// <summary>
        /// Gets or sets the consultation fee charged by the doctor.
        /// </summary>
        public decimal? Consultationfee { get; set; }

        /// <summary>
        /// Gets or sets the gender of the doctor.
        /// </summary>
        public string? Gender { get; set; }

        /// <summary>
        /// Gets or sets the date of birth of the doctor.
        /// </summary>
        public DateOnly? Dob { get; set; }

        /// <summary>
        /// Gets or sets the contact phone number of the doctor.
        /// </summary>
        public string? Phone { get; set; }

        /// <summary>
        /// Gets or sets the residential or clinic address of the doctor.
        /// </summary>
        public string? Address { get; set; }

        /// <summary>
        /// Gets or sets the doctor's availability start time.
        /// </summary>
        public TimeOnly? AvailabilityStart { get; set; }

        /// <summary>
        /// Gets or sets the doctor's availability end time.
        /// </summary>
        public TimeOnly? AvailabilityEnd { get; set; }
    }
}
