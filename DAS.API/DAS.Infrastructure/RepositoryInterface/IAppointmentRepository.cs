// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Interface
// File         : IAppointmentRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for CRUD and query operations related to Appointment entities, 
//                including date-based, doctor-based, and status-based filters.
// ====================================================================================================

using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using DAS.Domain.Models;

namespace DAS.Infrastructure.RepositoryInterface
{
    /// <summary>
    /// Defines a contract for managing <see cref="Appointment"/> entities, 
    /// providing asynchronous CRUD and advanced query operations.
    /// </summary>
    public interface IAppointmentRepository
    {
        /// <summary>
        /// Adds a new appointment record asynchronously.
        /// </summary>
        /// <param name="entity">The <see cref="Appointment"/> entity to be added.</param>
        /// <returns>
        /// The newly added <see cref="Appointment"/> entity.
        /// </returns>
        Task<Appointment> AddAsync(Appointment entity);

        /// <summary>
        /// Updates an existing appointment record asynchronously.
        /// </summary>
        /// <param name="entity">The <see cref="Appointment"/> entity containing updated values.</param>
        Task UpdateAsync(Appointment entity);

        /// <summary>
        /// Deletes an appointment record based on its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment to delete.</param>
        Task DeleteAsync(int id);

        /// <summary>
        /// Retrieves an appointment by its unique identifier asynchronously.
        /// </summary>
        /// <param name="id">The appointment's unique ID.</param>
        /// <returns>
        /// The <see cref="Appointment"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Appointment?> GetByIdAsync(int id);

        /// <summary>
        /// Retrieves all appointment records asynchronously.
        /// </summary>
        /// <returns>
        /// A list of all <see cref="Appointment"/> entities.
        /// </returns>
        Task<List<Appointment>> GetAllAsync();

        /// <summary>
        /// Retrieves all appointments that fall within a specified date range asynchronously.
        /// </summary>
        /// <param name="start">The start date of the range.</param>
        /// <param name="end">The end date of the range.</param>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities scheduled between the given dates.
        /// </returns>
        Task<List<Appointment>> GetAppointmentsByDateRangeAsync(DateTime start, DateTime end);

        /// <summary>
        /// Retrieves all appointments scheduled for a specific date asynchronously.
        /// </summary>
        /// <param name="date">The target appointment date.</param>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities matching the given date.
        /// </returns>
        Task<List<Appointment>> GetByDateAsync(DateTime date);

        /// <summary>
        /// Retrieves all appointments associated with a specific doctor asynchronously.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities assigned to the specified doctor.
        /// </returns>
        Task<List<Appointment>> GetByDoctorIdAsync(int doctorId);

        /// <summary>
        /// Retrieves appointments filtered by their status asynchronously.
        /// </summary>
        /// <param name="status">The appointment status (e.g., Pending, Completed, Cancelled).</param>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities matching the specified status.
        /// </returns>
        Task<List<Appointment>> GetByStatusAsync(string status);

        /// <summary>
        /// Retrieves all appointments ordered by their appointment date asynchronously.
        /// </summary>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities sorted by appointment date.
        /// </returns>
        Task<List<Appointment>> GetAppointmentsOrderedByDateAsync();
    }
}
