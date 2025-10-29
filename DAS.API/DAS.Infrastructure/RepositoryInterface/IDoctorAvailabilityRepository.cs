// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Interface
// File         : IDoctorAvailabilityRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for doctor availability repository operations, including CRUD 
//                functionalities for managing doctor availability schedules within the system.
// ====================================================================================================

using System.Collections.Generic;
using System.Threading.Tasks;
using DAS.Domain.Models;

namespace DAS.Infrastructure.RepositoryInterface
{
    /// <summary>
    /// Defines a contract for repository operations related to <see cref="DoctorAvailability"/> entities.
    /// Provides methods for performing CRUD operations and retrieving doctor availability details.
    /// </summary>
    public interface IDoctorAvailabilityRepository
    {
        /// <summary>
        /// Retrieves all <see cref="DoctorAvailability"/> records asynchronously.
        /// </summary>
        /// <returns>A list of all doctor availability records.</returns>
        Task<List<DoctorAvailability>> GetAllAsync();

        /// <summary>
        /// Retrieves all availability records for a specific doctor asynchronously.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>
        /// A list of <see cref="DoctorAvailability"/> records associated with the specified doctor.
        /// </returns>
        Task<List<DoctorAvailability>> GetByDoctorIdAsync(int doctorId);

        /// <summary>
        /// Retrieves a <see cref="DoctorAvailability"/> record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor availability record.</param>
        /// <returns>
        /// The matching <see cref="DoctorAvailability"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<DoctorAvailability?> GetByIdAsync(int id);

        /// <summary>
        /// Adds a new <see cref="DoctorAvailability"/> record to the database asynchronously.
        /// </summary>
        /// <param name="entity">The doctor availability entity to be added.</param>
        /// <returns>The newly added <see cref="DoctorAvailability"/> entity.</returns>
        Task<DoctorAvailability> AddAsync(DoctorAvailability entity);

        /// <summary>
        /// Updates an existing <see cref="DoctorAvailability"/> record asynchronously.
        /// </summary>
        /// <param name="entity">The doctor availability entity containing updated data.</param>
        Task UpdateAsync(DoctorAvailability entity);

        /// <summary>
        /// Deletes a <see cref="DoctorAvailability"/> record from the database using its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor availability record to delete.</param>
        Task DeleteAsync(int id);
    }
}
