// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Application - DTO
// File         : Userdto.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Contains Data Transfer Objects (DTOs) for User-related operations such as registration,
//                authentication, and user profile management.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAS.Application.DTO
{
    /// <summary>
    /// Represents the data structure for transferring user details across application layers.
    /// Used for displaying, updating, or managing user information within the system.
    /// </summary>
    public class Userdto
    {
        /// <summary>
        /// Unique identifier for the user.
        /// </summary>
        public int Userid { get; set; }

        /// <summary>
        /// Username used for authentication and identification.
        /// </summary>
        public string Username { get; set; } = string.Empty;

        /// <summary>
        /// Password associated with the user account.
        /// </summary>
        public string Password { get; set; } = string.Empty;

        /// <summary>
        /// User’s registered email address.
        /// </summary>
        public string? Email { get; set; }

        /// <summary>
        /// Role of the user (e.g., Admin, Doctor, Patient).
        /// </summary>
        public string Role { get; set; } = string.Empty;

        /// <summary>
        /// Full name of the user.
        /// </summary>
        public string? Fullname { get; set; }

        /// <summary>
        /// Gender of the user.
        /// </summary>
        public string? Gender { get; set; }

        /// <summary>
        /// Date of birth of the user.
        /// </summary>
        public DateOnly? Dateofbirth { get; set; }

        /// <summary>
        /// Contact phone number of the user.
        /// </summary>
        public string? Phonenumber { get; set; }

        /// <summary>
        /// Residential or communication address of the user.
        /// </summary>
        public string? Address { get; set; }

        /// <summary>
        /// Indicates whether the user account is currently active.
        /// </summary>
        public bool? Isactive { get; set; }

        /// <summary>
        /// Indicates whether the user account has been marked as deleted.
        /// </summary>
        public bool? Isdeleted { get; set; }

        /// <summary>
        /// Timestamp when the user account was created.
        /// </summary>
        public DateTime? CreatedAt { get; set; }

        /// <summary>
        /// Timestamp when the user account was last updated.
        /// </summary>
        public DateTime? UpdatedAt { get; set; }
    }

    /// <summary>
    /// Represents the data structure used for registering a new user within the system.
    /// This DTO is used during user onboarding or sign-up operations.
    /// </summary>
    public class RegisterDto
    {
        /// <summary>
        /// Username chosen by the user for login.
        /// </summary>
        public string Username { get; set; } = string.Empty;

        /// <summary>
        /// Password for securing the user account.
        /// </summary>
        public string Password { get; set; } = string.Empty;

        /// <summary>
        /// User’s registered email address.
        /// </summary>
        public string? Email { get; set; }

        /// <summary>
        /// Role assigned to the user upon registration (default: Patient).
        /// </summary>
        public string Role { get; set; } = "Patient";

        /// <summary>
        /// Full name of the user.
        /// </summary>
        public string? Fullname { get; set; }

        /// <summary>
        /// Gender of the user.
        /// </summary>
        public string? Gender { get; set; }

        /// <summary>
        /// Date of birth of the user.
        /// </summary>
        public DateOnly? Dateofbirth { get; set; }

        /// <summary>
        /// Contact phone number of the user.
        /// </summary>
        public string? Phonenumber { get; set; }

        /// <summary>
        /// Residential or communication address of the user.
        /// </summary>
        public string? Address { get; set; }
    }
}
