// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Interface
// File         : IPatientRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for patient repository operations, including CRUD functionalities
//                and advanced query methods for patient information retrieval.
// ====================================================================================================

using DAS.Domain.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.Infrastructure.RepositoryInterface
{
    /// <summary>
    /// Defines a contract for repository operations related to <see cref="Patient"/> entities.
    /// Provides methods for performing CRUD operations and patient-specific retrieval queries.
    /// </summary>
    public interface IPatientRepository
    {
        /// <summary>
        /// Adds a new <see cref="Patient"/> record to the database asynchronously.
        /// </summary>
        /// <param name="entity">The patient entity to be added.</param>
        /// <returns>The newly added <see cref="Patient"/> entity.</returns>
        Task<Patient> AddAsync(Patient entity);

        /// <summary>
        /// Updates an existing <see cref="Patient"/> record in the database asynchronously.
        /// </summary>
        /// <param name="entity">The patient entity containing updated data.</param>
        Task UpdateAsync(Patient entity);

        /// <summary>
        /// Deletes a <see cref="Patient"/> record from the database using its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the patient to delete.</param>
        Task DeleteAsync(int id);

        /// <summary>
        /// Retrieves a <see cref="Patient"/> record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the patient.</param>
        /// <returns>
        /// The matching <see cref="Patient"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Patient?> GetByIdAsync(int id);

        /// <summary>
        /// Retrieves all <see cref="Patient"/> records asynchronously.
        /// </summary>
        /// <returns>A list of all patients.</returns>
        Task<List<Patient>> GetAllAsync();

        /// <summary>
        /// Searches for patients using a keyword that matches either name or email.
        /// </summary>
        /// <param name="search">The search keyword (partial name or email).</param>
        /// <returns>
        /// A list of <see cref="Patient"/> entities that match the given search criteria.
        /// </returns>
        Task<List<Patient>> GetPatientsByNameOrEmailAsync(string search);

        /// <summary>
        /// Retrieves all patients ordered alphabetically by first and last name.
        /// </summary>
        /// <returns>A sorted list of <see cref="Patient"/> entities.</returns>
        Task<List<Patient>> GetPatientsOrderedByNameAsync();

        /// <summary>
        /// Retrieves a <see cref="Patient"/> record based on their phone number.
        /// </summary>
        /// <param name="phone">The patient's phone number.</param>
        /// <returns>
        /// The matching <see cref="Patient"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Patient?> GetByPhoneAsync(string phone);

        /// <summary>
        /// Retrieves all <see cref="Patient"/> records matching a specific first name.
        /// </summary>
        /// <param name="firstName">The patient's first name.</param>
        /// <returns>
        /// A list of <see cref="Patient"/> entities with the specified first name.
        /// </returns>
        Task<List<Patient>> GetByFirstNameAsync(string firstName);

        /// <summary>
        /// Retrieves a <see cref="Patient"/> record by their registered email address.
        /// </summary>
        /// <param name="email">The patient's email address.</param>
        /// <returns>
        /// The matching <see cref="Patient"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Patient?> GetByEmailAsync(string email);
    }
}
