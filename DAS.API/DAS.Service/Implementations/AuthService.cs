// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Implementation
// File         : AuthService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Implements authentication and registration business logic for the application.
//                Provides methods for user login, validation, and registration with repository support.
// ====================================================================================================

using DAS.Application.DTO;
using DAS.Domain.Models;
using DAS.Infrastructure.RepositoryInterface;
using DAS.Service.Interfaces;
using System.Threading.Tasks;

namespace DAS.Service.Implementations
{
    /// <summary>
    /// Provides authentication and user management services.
    /// Handles login, registration, and validation operations through repository interfaces.
    /// </summary>
    public class AuthService : IAuthService
    {
        private readonly IAuthRepository _authRepo;

        #region Constructor
        /// <summary>
        /// Initializes a new instance of the <see cref="AuthService"/> class.
        /// </summary>
        /// <param name="authRepo">Repository for authentication operations.</param>
        public AuthService(IAuthRepository authRepo)
        {
            _authRepo = authRepo;
        }
        #endregion

        #region Login Methods
        /// <summary>
        /// Authenticates a user using a username and password.
        /// </summary>
        /// <param name="username">The username of the user.</param>
        /// <param name="password">The user's password.</param>
        /// <returns>A <see cref="Userdto"/> if valid; otherwise, null.</returns>
        public async Task<Userdto?> LoginAsync(string username, string password)
        {
            var user = await _authRepo.ValidateAsync(username, password);
            if (user == null) return null;
            return ToDto(user);
        }

        /// <summary>
        /// Authenticates a user using an email and password.
        /// </summary>
        /// <param name="email">The user's email address.</param>
        /// <param name="password">The user's password.</param>
        /// <returns>A <see cref="Userdto"/> if valid; otherwise, null.</returns>
        public async Task<Userdto?> LoginByEmailAsync(string email, string password)
        {
            var user = await _authRepo.ValidateByEmailAsync(email, password);
            if (user == null) return null;
            return ToDto(user);
        }
        #endregion

        #region Register Method
        /// <summary>
        /// Registers a new user after validating uniqueness and data integrity.
        /// </summary>
        /// <param name="dto">The registration details.</param>
        /// <returns>The created <see cref="Userdto"/>.</returns>
        /// <exception cref="ArgumentException">Thrown when username or email already exists.</exception>
        public async Task<Userdto> RegisterAsync(RegisterDto dto)
        {
            ValidateRegisterDto(dto);

            // Check for existing username
            var existingUserByUsername = await _authRepo.GetByUsernameAsync(dto.Username);
            if (existingUserByUsername != null)
                throw new ArgumentException("Username already exists. Please choose a different username.");

            // Check for existing email
            var existingUserByEmail = await _authRepo.GetByEmailAsync(dto.Email);
            if (existingUserByEmail != null)
                throw new ArgumentException("Email already exists. Please use a different email address.");

            var entity = new User
            {
                Username = dto.Username,
                Password = dto.Password,
                Email = dto.Email,
                Role = dto.Role,
                Fullname = dto.Fullname,
                Gender = dto.Gender,
                Dateofbirth = dto.Dateofbirth,
                Phonenumber = dto.Phonenumber,
                Address = dto.Address,
                Isactive = true,
                Isdeleted = false
                // CreatedAt and UpdatedAt handled by database defaults
            };

            var created = await _authRepo.RegisterAsync(entity);
            return ToDto(created);
        }
        #endregion

        #region Mapping Methods
        /// <summary>
        /// Converts a <see cref="User"/> entity to a <see cref="Userdto"/>.
        /// </summary>
        private static Userdto ToDto(User u) => new Userdto
        {
            Userid = u.Userid,
            Username = u.Username,
            Password = u.Password,
            Email = u.Email,
            Role = u.Role,
            Fullname = u.Fullname,
            Gender = u.Gender,
            Dateofbirth = u.Dateofbirth,
            Phonenumber = u.Phonenumber,
            Address = u.Address,
            Isactive = u.Isactive,
            Isdeleted = u.Isdeleted,
            CreatedAt = u.CreatedAt,
            UpdatedAt = u.UpdatedAt
        };

        /// <summary>
        /// Converts a <see cref="Userdto"/> DTO to a <see cref="User"/> entity.
        /// </summary>
        private static User ToEntity(Userdto u) => new User
        {
            Userid = u.Userid,
            Username = u.Username,
            Password = u.Password,
            Email = u.Email,
            Role = u.Role,
            Fullname = u.Fullname,
            Gender = u.Gender,
            Dateofbirth = u.Dateofbirth,
            Phonenumber = u.Phonenumber,
            Address = u.Address,
            Isactive = u.Isactive,
            Isdeleted = u.Isdeleted
            // CreatedAt and UpdatedAt handled by database
        };
        #endregion

        #region Validation Methods
        /// <summary>
        /// Validates user details for required fields and length constraints.
        /// </summary>
        private static void Validate(Userdto u)
        {
            if (string.IsNullOrWhiteSpace(u.Username))
                throw new System.ArgumentException("Username is required.");
            if (string.IsNullOrWhiteSpace(u.Password))
                throw new System.ArgumentException("Password is required.");
            if (string.IsNullOrWhiteSpace(u.Role))
                throw new System.ArgumentException("Role is required.");

            if (u.Username?.Length > 10)
                throw new System.ArgumentException("Username exceeds maximum length of 10 characters.");
            if (u.Password?.Length > 8)
                throw new System.ArgumentException("Password exceeds maximum length of 8 characters.");
            if (u.Email != null && u.Email.Length > 15)
                throw new System.ArgumentException("Email exceeds maximum length of 15 characters.");
            if (u.Fullname != null && u.Fullname.Length > 15)
                throw new System.ArgumentException("Fullname exceeds maximum length of 15 characters.");
            if (u.Gender != null && u.Gender.Length > 6)
                throw new System.ArgumentException("Gender exceeds maximum length of 6 characters.");
            if (u.Phonenumber != null && u.Phonenumber.Length > 10)
                throw new System.ArgumentException("Phonenumber exceeds maximum length of 10 characters.");
            if (u.Role?.Length > 10)
                throw new System.ArgumentException("Role exceeds maximum length of 10 characters.");
        }

        /// <summary>
        /// Validates registration DTO details for required fields and constraints.
        /// </summary>
        private static void ValidateRegisterDto(RegisterDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Username))
                throw new System.ArgumentException("Username is required.");
            if (string.IsNullOrWhiteSpace(dto.Password))
                throw new System.ArgumentException("Password is required.");
            if (string.IsNullOrWhiteSpace(dto.Role))
                throw new System.ArgumentException("Role is required.");

            if (dto.Username?.Length > 10)
                throw new System.ArgumentException("Username exceeds maximum length of 10 characters.");
            if (dto.Password?.Length > 8)
                throw new System.ArgumentException("Password exceeds maximum length of 8 characters.");
            if (dto.Email != null && dto.Email.Length > 15)
                throw new System.ArgumentException("Email exceeds maximum length of 15 characters.");
            if (dto.Fullname != null && dto.Fullname.Length > 15)
                throw new System.ArgumentException("Fullname exceeds maximum length of 15 characters.");
            if (dto.Gender != null && dto.Gender.Length > 6)
                throw new System.ArgumentException("Gender exceeds maximum length of 6 characters.");
            if (dto.Phonenumber != null && dto.Phonenumber.Length > 10)
                throw new System.ArgumentException("Phonenumber exceeds maximum length of 10 characters.");
            if (dto.Role?.Length > 10)
                throw new System.ArgumentException("Role exceeds maximum length of 10 characters.");
        }
        #endregion
    }
}
