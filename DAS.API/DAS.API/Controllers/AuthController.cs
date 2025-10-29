// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : API - Controller
// File         : AuthController.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Controller responsible for handling authentication operations, including user login
//                and registration, with JWT token generation and secure access control.
// ====================================================================================================

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using DAS.Service.Interfaces;
using DAS.Application.DTO;
using DAS.API.Auth;
using DAS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using System.Threading.Tasks;

namespace DAS.API.Controllers
{
    /// <summary>
    /// Provides authentication endpoints for user login and registration.
    /// </summary>
    /// <remarks>
    /// This controller handles login via username or email, user registration,
    /// and generates JWT tokens for authorized access across the system.
    /// </remarks>
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly IJwtTokenService _jwt;

        /// <summary>
        /// Initializes a new instance of the <see cref="AuthController"/> class.
        /// </summary>
        /// <param name="authService">Service responsible for authentication logic.</param>
        /// <param name="jwt">Service responsible for generating JWT tokens.</param>
        public AuthController(IAuthService authService, IJwtTokenService jwt)
        {
            _authService = authService;
            _jwt = jwt;
        }

        /// <summary>
        /// Authenticates a user using their username or email and password.
        /// </summary>
        /// <param name="dto">Authentication data including username/email and password.</param>
        /// <returns>JWT token with user information if authentication succeeds.</returns>
        /// <response code="200">Returns JWT token and authenticated user info.</response>
        /// <response code="400">If required fields are missing.</response>
        /// <response code="401">If credentials are invalid.</response>
        [HttpPost("login")]
        [AllowAnonymous]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        public async Task<ActionResult<object>> Login([FromBody] Authdto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Password))
                return BadRequest("Password is required.");

            Userdto? user = null;

            // 🔹 Login either by Email or Username
            if (!string.IsNullOrWhiteSpace(dto.Email))
                user = await _authService.LoginByEmailAsync(dto.Email!, dto.Password);
            else
            {
                if (string.IsNullOrWhiteSpace(dto.Username))
                    return BadRequest("Username or Email is required.");
                user = await _authService.LoginAsync(dto.Username, dto.Password);
            }

            if (user == null)
                return Unauthorized("Invalid credentials. Please check your username/email and password.");

            // 🔹 Generate JWT token
            var token = _jwt.Generate(new User
            {
                Userid = user.Userid,
                Username = user.Username,
                Role = user.Role ?? "User"
            });

            return Ok(new
            {
                message = "Login successful.",
                token,
                user
            });
        }

        /// <summary>
        /// Registers a new user in the system.
        /// </summary>
        /// <param name="registerDto">User registration data (name, email, password, etc.).</param>
        /// <returns>Created user details upon successful registration.</returns>
        /// <response code="201">If registration is successful.</response>
        /// <response code="400">If validation fails or user already exists.</response>
        [HttpPost("register")]
        [AllowAnonymous]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<Userdto>> Register([FromBody] RegisterDto registerDto)
        {
            try
            {
                var created = await _authService.RegisterAsync(registerDto);
                return CreatedAtAction("GetById", "User", new { id = created.Userid }, created);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An unexpected error occurred during registration.", detail = ex.Message });
            }
        }
    }
}
