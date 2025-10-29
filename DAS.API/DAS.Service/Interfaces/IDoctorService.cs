// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Interface
// File         : IDoctorService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for managing Doctor entities, providing CRUD operations 
//                and data handling logic for doctor management within the system.
// ====================================================================================================

using DAS.Application.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.Service.Interfaces
{
    /// <summary>
    /// Defines the service interface for managing doctors within the Doctor Appointment Scheduler.
    /// </summary>
    /// <remarks>
    /// Provides asynchronous CRUD operations for handling <see cref="Doctordto"/> objects.
    /// This interface serves as a bridge between the controller and repository layers,
    /// ensuring clean separation of concerns and consistent data access patterns.
    /// </remarks>
    public interface IDoctorService
    {
        /// <summary>
        /// Retrieves all doctors from the system.
        /// </summary>
        /// <returns>A list of <see cref="Doctordto"/> representing all registered doctors.</returns>
        Task<List<Doctordto>> GetAllAsync();

        /// <summary>
        /// Retrieves a specific doctor by their unique identifier.
        /// </summary>
        /// <param name="id">The unique ID of the doctor.</param>
        /// <returns>
        /// The corresponding <see cref="Doctordto"/> if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Doctordto?> GetByIdAsync(int id);

        /// <summary>
        /// Adds a new doctor record to the system.
        /// </summary>
        /// <param name="dto">The <see cref="Doctordto"/> object containing doctor details.</param>
        /// <returns>
        /// The newly created <see cref="Doctordto"/> after persistence.
        /// </returns>
        Task<Doctordto> AddAsync(Doctordto dto);

        /// <summary>
        /// Updates an existing doctor’s information.
        /// </summary>
        /// <param name="dto">The <see cref="Doctordto"/> object containing updated doctor details.</param>
        Task UpdateAsync(Doctordto dto);

        /// <summary>
        /// Deletes a doctor record from the system by ID.
        /// </summary>
        /// <param name="id">The unique ID of the doctor to delete.</param>
        Task DeleteAsync(int id);
    }
}
