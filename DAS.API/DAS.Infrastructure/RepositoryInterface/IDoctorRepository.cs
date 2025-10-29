// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Interface
// File         : IDoctorRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for doctor repository operations, including CRUD functionalities
//                for managing doctor information within the system.
// ====================================================================================================

using System.Collections.Generic;
using System.Threading.Tasks;
using DAS.Domain.Models;

namespace DAS.Infrastructure.RepositoryInterface
{
    /// <summary>
    /// Defines a contract for repository operations related to <see cref="Doctor"/> entities.
    /// Provides methods for performing CRUD operations and retrieving doctor details.
    /// </summary>
    public interface IDoctorRepository
    {
        /// <summary>
        /// Retrieves all <see cref="Doctor"/> records asynchronously.
        /// </summary>
        /// <returns>A list of all doctors.</returns>
        Task<List<Doctor>> GetAllAsync();

        /// <summary>
        /// Retrieves a <see cref="Doctor"/> record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor.</param>
        /// <returns>
        /// The matching <see cref="Doctor"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Doctor?> GetByIdAsync(int id);

        /// <summary>
        /// Adds a new <see cref="Doctor"/> record to the database asynchronously.
        /// </summary>
        /// <param name="entity">The doctor entity to be added.</param>
        /// <returns>The newly added <see cref="Doctor"/> entity.</returns>
        Task<Doctor> AddAsync(Doctor entity);

        /// <summary>
        /// Updates an existing <see cref="Doctor"/> record in the database asynchronously.
        /// </summary>
        /// <param name="entity">The doctor entity containing updated data.</param>
        Task UpdateAsync(Doctor entity);

        /// <summary>
        /// Deletes a <see cref="Doctor"/> record from the database using its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor to delete.</param>
        Task DeleteAsync(int id);
    }
}
