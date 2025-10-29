// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Interface
// File         : IAuthService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines authentication-related service contracts, including login and registration 
//                operations for system users.
// ====================================================================================================

using DAS.Application.DTO;
using System.Threading.Tasks;

namespace DAS.Service.Interfaces
{
    /// <summary>
    /// Defines the service interface responsible for user authentication and registration.
    /// </summary>
    /// <remarks>
    /// Provides methods for validating user credentials and registering new users in the system.
    /// </remarks>
    public interface IAuthService
    {
        /// <summary>
        /// Validates user credentials using a username and password.
        /// </summary>
        /// <param name="username">The username of the user attempting to log in.</param>
        /// <param name="password">The password associated with the given username.</param>
        /// <returns>
        /// A <see cref="Userdto"/> object if authentication is successful; otherwise, <c>null</c>.
        /// </returns>
        Task<Userdto?> LoginAsync(string username, string password);

        /// <summary>
        /// Validates user credentials using an email address and password.
        /// </summary>
        /// <param name="email">The email address of the user attempting to log in.</param>
        /// <param name="password">The password associated with the given email address.</param>
        /// <returns>
        /// A <see cref="Userdto"/> object if authentication is successful; otherwise, <c>null</c>.
        /// </returns>
        Task<Userdto?> LoginByEmailAsync(string email, string password);

        /// <summary>
        /// Registers a new user into the system.
        /// </summary>
        /// <param name="dto">A <see cref="RegisterDto"/> object containing registration details.</param>
        /// <returns>
        /// A <see cref="Userdto"/> object representing the newly registered user.
        /// </returns>
        Task<Userdto> RegisterAsync(RegisterDto dto);
    }
}
