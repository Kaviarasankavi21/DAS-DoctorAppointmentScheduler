// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Application - DTO
// File         : Authdto.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the Data Transfer Object (DTO) used for authentication and login operations.
//                Transfers user credentials and role information securely between layers.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAS.Application.DTO
{
    /// <summary>
    /// Represents user authentication information used during login or authorization processes.
    /// </summary>
    public class Authdto
    {
        /// <summary>
        /// Gets or sets the username used for authentication.
        /// </summary>
        public string Username { get; set; } = string.Empty;

        /// <summary>
        /// Gets or sets the password used for authentication.
        /// </summary>
        public string Password { get; set; } = string.Empty;

        /// <summary>
        /// Gets or sets the email address of the user (optional).
        /// </summary>
        public string? Email { get; set; }

        /// <summary>
        /// Gets or sets the role assigned to the user (e.g., Admin, Doctor, or Patient).
        /// </summary>
        public string Role { get; set; } = string.Empty;
    }
}
