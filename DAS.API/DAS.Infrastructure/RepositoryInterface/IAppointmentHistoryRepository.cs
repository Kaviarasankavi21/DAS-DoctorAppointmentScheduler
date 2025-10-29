// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Interface
// File         : IAppointmentHistoryRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for CRUD and query operations related to AppointmentHistory 
//                entities, including data retrieval with related Appointment information.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using DAS.Domain.Models;

namespace DAS.Infrastructure.RepositoryInterface
{
    /// <summary>
    /// Defines an abstraction for managing <see cref="AppointmentHistory"/> entities,
    /// providing asynchronous CRUD operations and query capabilities.
    /// </summary>
    public interface IAppointmentHistoryRepository
    {
        /// <summary>
        /// Retrieves all appointment history records asynchronously.
        /// </summary>
        /// <returns>
        /// A list of all <see cref="AppointmentHistory"/> entities.
        /// </returns>
        Task<List<AppointmentHistory>> GetAllAsync();

        /// <summary>
        /// Retrieves a specific appointment history record based on its unique identifier asynchronously.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment history record.</param>
        /// <returns>
        /// The <see cref="AppointmentHistory"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<AppointmentHistory?> GetByIdAsync(int id);

        /// <summary>
        /// Adds a new appointment history record asynchronously.
        /// </summary>
        /// <param name="entity">The <see cref="AppointmentHistory"/> entity to be added.</param>
        /// <returns>
        /// The newly added <see cref="AppointmentHistory"/> entity.
        /// </returns>
        Task<AppointmentHistory> AddAsync(AppointmentHistory entity);

        /// <summary>
        /// Updates an existing appointment history record asynchronously.
        /// </summary>
        /// <param name="entity">The <see cref="AppointmentHistory"/> entity containing updated values.</param>
        Task UpdateAsync(AppointmentHistory entity);

        /// <summary>
        /// Deletes an appointment history record based on its unique identifier asynchronously.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment history record to delete.</param>
        Task DeleteAsync(int id);
    }
}
