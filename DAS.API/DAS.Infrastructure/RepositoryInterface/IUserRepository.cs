// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Interface
// File         : IUserRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for user repository operations, including CRUD functionalities
//                and user-specific retrieval methods.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAS.Domain.Models;

namespace DAS.Infrastructure.RepositoryInterface
{
    /// <summary>
    /// Defines a contract for repository operations related to <see cref="User"/> entities.
    /// Provides methods for performing CRUD operations and retrieving user details.
    /// </summary>
    public interface IUserRepository
    {
        /// <summary>
        /// Retrieves all <see cref="User"/> records asynchronously.
        /// </summary>
        /// <returns>A list of all users.</returns>
        Task<List<User>> GetAllAsync();

        /// <summary>
        /// Retrieves a specific <see cref="User"/> record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the user.</param>
        /// <returns>
        /// The matching <see cref="User"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<User?> GetByIdAsync(int id);

        /// <summary>
        /// Retrieves a <see cref="User"/> record by their username.
        /// </summary>
        /// <param name="username">The username of the user to retrieve.</param>
        /// <returns>
        /// The matching <see cref="User"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<User?> GetByUsernameAsync(string username);

        /// <summary>
        /// Adds a new <see cref="User"/> record to the database asynchronously.
        /// </summary>
        /// <param name="entity">The user entity to be added.</param>
        /// <returns>
        /// The newly added <see cref="User"/> entity.
        /// </returns>
        Task<User> AddAsync(User entity);

        /// <summary>
        /// Updates an existing <see cref="User"/> record asynchronously.
        /// </summary>
        /// <param name="entity">The user entity containing updated information.</param>
        Task UpdateAsync(User entity);

        /// <summary>
        /// Deletes a <see cref="User"/> record based on its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the user to delete.</param>
        Task DeleteAsync(int id);
    }
}
