// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Interface
// File         : IDoctorAvailabilityService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for managing DoctorAvailability entities, providing methods 
//                for CRUD operations and filtering availability data by doctor ID.
// ====================================================================================================

using DAS.Application.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.Service.Interfaces
{
    /// <summary>
    /// Defines the service interface for managing doctor availability schedules.
    /// </summary>
    /// <remarks>
    /// Provides asynchronous CRUD operations for handling <see cref="DoctorAvailabilitydto"/> objects.
    /// Supports filtering availability records by doctor ID and general retrieval of all records.
    /// </remarks>
    public interface IDoctorAvailabilityService
    {
        /// <summary>
        /// Retrieves all doctor availability records from the system.
        /// </summary>
        /// <returns>A list of <see cref="DoctorAvailabilitydto"/> representing all availability schedules.</returns>
        Task<List<DoctorAvailabilitydto>> GetAllAsync();

        /// <summary>
        /// Retrieves doctor availability records by a specific doctor's ID.
        /// </summary>
        /// <param name="doctorId">The unique ID of the doctor.</param>
        /// <returns>
        /// A list of <see cref="DoctorAvailabilitydto"/> associated with the given doctor ID.
        /// </returns>
        Task<List<DoctorAvailabilitydto>> GetByDoctorIdAsync(int doctorId);

        /// <summary>
        /// Retrieves a single availability record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique ID of the availability record.</param>
        /// <returns>
        /// The corresponding <see cref="DoctorAvailabilitydto"/> if found; otherwise, <c>null</c>.
        /// </returns>
        Task<DoctorAvailabilitydto?> GetByIdAsync(int id);

        /// <summary>
        /// Adds a new doctor availability record to the system.
        /// </summary>
        /// <param name="dto">The <see cref="DoctorAvailabilitydto"/> object containing availability details.</param>
        /// <returns>
        /// The newly created <see cref="DoctorAvailabilitydto"/> after persistence.
        /// </returns>
        Task<DoctorAvailabilitydto> AddAsync(DoctorAvailabilitydto dto);

        /// <summary>
        /// Updates an existing doctor availability record.
        /// </summary>
        /// <param name="dto">The <see cref="DoctorAvailabilitydto"/> object containing updated availability details.</param>
        Task UpdateAsync(DoctorAvailabilitydto dto);

        /// <summary>
        /// Deletes a doctor availability record from the system.
        /// </summary>
        /// <param name="id">The unique ID of the availability record to delete.</param>
        Task DeleteAsync(int id);
    }
}
