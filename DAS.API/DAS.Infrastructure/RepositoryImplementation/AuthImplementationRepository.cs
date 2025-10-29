// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Implementation
// File         : AuthImplementationRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Repository implementation responsible for performing authentication-related 
//                operations such as validating user credentials, registering new users, and 
//                retrieving user information using Entity Framework Core.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAS.Domain.Models;
using DAS.Infrastructure.RepositoryInterface;
using Microsoft.EntityFrameworkCore;

namespace DAS.Infrastructure.RepositoryImplementation
{
    /// <summary>
    /// Repository implementation responsible for authentication operations,
    /// such as validating user credentials, registering users, and retrieving user details.
    /// </summary>
    public class AuthImplementationRepository : IAuthRepository
    {
        private readonly DasContext _db;

        /// <summary>
        /// Initializes a new instance of the <see cref="AuthImplementationRepository"/> class.
        /// </summary>
        /// <param name="db">The database context used for performing authentication operations.</param>
        public AuthImplementationRepository(DasContext db)
        {
            _db = db;
        }

        /// <summary>
        /// Validates a user by checking if the provided username and password are correct.
        /// </summary>
        /// <param name="username">The username of the user attempting to log in.</param>
        /// <param name="password">The password provided by the user.</param>
        /// <returns>
        /// Returns a <see cref="User"/> object if the credentials are valid; otherwise, <c>null</c>.
        /// </returns>
        public async Task<User?> ValidateAsync(string username, string password)
        {
            var uname = (username ?? string.Empty).Trim().ToLower();
            var pwd = (password ?? string.Empty).Trim();
            return await _db.Users.AsNoTracking()
                .FirstOrDefaultAsync(u => u.Username != null && u.Username.ToLower() == uname && u.Password == pwd);
        }

        /// <summary>
        /// Validates a user using their email address and password.
        /// </summary>
        /// <param name="email">The email address of the user attempting to log in.</param>
        /// <param name="password">The password provided by the user.</param>
        /// <returns>
        /// Returns a <see cref="User"/> object if the email and password match; otherwise, <c>null</c>.
        /// </returns>
        public async Task<User?> ValidateByEmailAsync(string email, string password)
        {
            var mail = (email ?? string.Empty).Trim().ToLower();
            var pwd = (password ?? string.Empty).Trim();
            return await _db.Users.AsNoTracking()
                .FirstOrDefaultAsync(u => u.Email != null && u.Email.ToLower() == mail && u.Password == pwd);
        }

        /// <summary>
        /// Registers a new user in the system by adding their details to the database.
        /// </summary>
        /// <param name="user">The <see cref="User"/> entity containing registration details.</param>
        /// <returns>
        /// Returns the newly created <see cref="User"/> object after successful registration.
        /// </returns>
        public async Task<User> RegisterAsync(User user)
        {
            _db.Users.Add(user);
            await _db.SaveChangesAsync();
            return user;
        }

        /// <summary>
        /// Retrieves a user record based on their username.
        /// </summary>
        /// <param name="username">The username to search for.</param>
        /// <returns>
        /// Returns a <see cref="User"/> object if found; otherwise, <c>null</c>.
        /// </returns>
        public async Task<User?> GetByUsernameAsync(string username)
        {
            var uname = (username ?? string.Empty).Trim().ToLower();
            return await _db.Users.AsNoTracking()
                .FirstOrDefaultAsync(u => u.Username != null && u.Username.ToLower() == uname);
        }

        /// <summary>
        /// Retrieves a user record based on their email address.
        /// </summary>
        /// <param name="email">The email address to search for.</param>
        /// <returns>
        /// Returns a <see cref="User"/> object if found; otherwise, <c>null</c>.
        /// </returns>
        public async Task<User?> GetByEmailAsync(string email)
        {
            var mail = (email ?? string.Empty).Trim().ToLower();
            return await _db.Users.AsNoTracking()
                .FirstOrDefaultAsync(u => u.Email != null && u.Email.ToLower() == mail);
        }
    }
}
