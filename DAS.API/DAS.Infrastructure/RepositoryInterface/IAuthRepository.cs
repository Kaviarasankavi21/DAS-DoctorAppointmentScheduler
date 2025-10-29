// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Interface
// File         : IAuthRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for user authentication and registration operations, including 
//                validation by username or email and user registration functionality.
// ====================================================================================================

using System.Threading.Tasks;
using DAS.Domain.Models;

namespace DAS.Infrastructure.RepositoryInterface
{
    /// <summary>
    /// Defines a contract for authentication-related operations such as 
    /// user validation and registration.
    /// </summary>
    public interface IAuthRepository
    {
        /// <summary>
        /// Validates a user based on their username and password asynchronously.
        /// </summary>
        /// <param name="username">The username of the user attempting to log in.</param>
        /// <param name="password">The password provided for authentication.</param>
        /// <returns>
        /// The <see cref="User"/> entity if credentials are valid; otherwise, <c>null</c>.
        /// </returns>
        Task<User?> ValidateAsync(string username, string password);

        /// <summary>
        /// Validates a user based on their email and password asynchronously.
        /// </summary>
        /// <param name="email">The email address of the user attempting to log in.</param>
        /// <param name="password">The password provided for authentication.</param>
        /// <returns>
        /// The <see cref="User"/> entity if credentials are valid; otherwise, <c>null</c>.
        /// </returns>
        Task<User?> ValidateByEmailAsync(string email, string password);

        /// <summary>
        /// Registers a new user asynchronously.
        /// </summary>
        /// <param name="user">The <see cref="User"/> entity containing registration details.</param>
        /// <returns>
        /// The newly registered <see cref="User"/> entity.
        /// </returns>
        Task<User> RegisterAsync(User user);

        /// <summary>
        /// Retrieves a user by their username asynchronously.
        /// </summary>
        /// <param name="username">The username to search for.</param>
        /// <returns>
        /// The matching <see cref="User"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<User?> GetByUsernameAsync(string username);

        /// <summary>
        /// Retrieves a user by their email address asynchronously.
        /// </summary>
        /// <param name="email">The email address to search for.</param>
        /// <returns>
        /// The matching <see cref="User"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<User?> GetByEmailAsync(string email);
    }
}
