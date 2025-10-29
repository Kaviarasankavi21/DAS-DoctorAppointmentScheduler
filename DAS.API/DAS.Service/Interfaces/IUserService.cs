// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Interface
// File         : IUserService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for managing User entities, providing methods for CRUD operations
//                and user retrieval by username for authentication and account management.
// ====================================================================================================

using DAS.Application.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.Service.Interfaces
{
    /// <summary>
    /// Defines the service interface for managing user data within the Doctor Appointment Scheduler.
    /// </summary>
    /// <remarks>
    /// This interface provides CRUD operations and lookup methods for retrieving users by ID or username.
    /// It ensures consistent handling of <see cref="Userdto"/> objects across the service layer.
    /// </remarks>
    public interface IUserService
    {
        /// <summary>
        /// Retrieves all users in the system.
        /// </summary>
        /// <returns>A list of <see cref="Userdto"/> representing all users.</returns>
        Task<List<Userdto>> GetAllAsync();

        /// <summary>
        /// Retrieves a specific user by their unique identifier.
        /// </summary>
        /// <param name="id">The unique ID of the user.</param>
        /// <returns>
        /// The corresponding <see cref="Userdto"/> if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Userdto?> GetByIdAsync(int id);

        /// <summary>
        /// Retrieves a user by their username.
        /// </summary>
        /// <param name="username">The username of the user to find.</param>
        /// <returns>
        /// The matching <see cref="Userdto"/> if the username exists; otherwise, <c>null</c>.
        /// </returns>
        Task<Userdto?> GetByUsernameAsync(string username);

        /// <summary>
        /// Adds a new user record to the system.
        /// </summary>
        /// <param name="dto">The <see cref="Userdto"/> object containing user details.</param>
        /// <returns>
        /// The newly created <see cref="Userdto"/> after being persisted.
        /// </returns>
        Task<Userdto> AddAsync(Userdto dto);

        /// <summary>
        /// Updates an existing user’s information.
        /// </summary>
        /// <param name="dto">The <see cref="Userdto"/> object containing updated user details.</param>
        Task UpdateAsync(Userdto dto);

        /// <summary>
        /// Deletes a user record by their unique identifier.
        /// </summary>
        /// <param name="id">The unique ID of the user to delete.</param>
        Task DeleteAsync(int id);
    }
}
