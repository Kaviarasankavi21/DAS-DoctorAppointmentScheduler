// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Implementation
// File         : AppointmentImplementationRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Repository implementation for handling operations related to Appointment entities.
//                Provides CRUD functionality and appointment-specific queries using Entity Framework Core.
// ====================================================================================================

using DAS.Domain.Models;
using DAS.Infrastructure.RepositoryInterface;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace DAS.Infrastructure.RepositoryImplementation
{
    /// <summary>
    /// Repository implementation for handling operations related to <see cref="Appointment"/> entities.
    /// Provides CRUD functionality and appointment-specific queries.
    /// </summary>
    public class AppointmentImplementationRepository : IAppointmentRepository
    {
        private readonly DasContext _db;

        /// <summary>
        /// Initializes a new instance of the <see cref="AppointmentImplementationRepository"/> class.
        /// </summary>
        /// <param name="db">Database context used for interacting with the Appointment data.</param>
        public AppointmentImplementationRepository(DasContext db)
        {
            _db = db;
        }

        /// <summary>
        /// Adds a new appointment record asynchronously to the database.
        /// </summary>
        /// <param name="entity">The appointment entity to be added.</param>
        /// <returns>The newly added <see cref="Appointment"/> entity.</returns>
        public async Task<Appointment> AddAsync(Appointment entity)
        {
            _db.Appointments.Add(entity);
            await _db.SaveChangesAsync();
            return entity;
        }

        /// <summary>
        /// Updates an existing appointment record asynchronously.
        /// </summary>
        /// <param name="entity">The appointment entity with updated values.</param>
        public async Task UpdateAsync(Appointment entity)
        {
            _db.Entry(entity).State = EntityState.Modified;
            await _db.SaveChangesAsync();
        }

        /// <summary>
        /// Deletes an appointment record from the database using its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment to delete.</param>
        public async Task DeleteAsync(int id)
        {
            var found = await _db.Appointments.FindAsync(id);
            if (found != null)
            {
                _db.Appointments.Remove(found);
                await _db.SaveChangesAsync();
            }
        }

        /// <summary>
        /// Retrieves an appointment by its unique identifier.
        /// </summary>
        /// <param name="id">The appointment's unique ID.</param>
        /// <returns>
        /// The <see cref="Appointment"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        public async Task<Appointment?> GetByIdAsync(int id)
        {
            return await _db.Appointments.AsNoTracking().FirstOrDefaultAsync(a => a.Appointmentid == id);
        }

        /// <summary>
        /// Retrieves all appointment records asynchronously.
        /// </summary>
        /// <returns>A list of all <see cref="Appointment"/> entities.</returns>
        public async Task<List<Appointment>> GetAllAsync()
        {
            return await _db.Appointments.AsNoTracking().ToListAsync();
        }

        /// <summary>
        /// Retrieves all appointments that fall within a specified date range.
        /// </summary>
        /// <param name="start">The start date of the range.</param>
        /// <param name="end">The end date of the range.</param>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities that occur between the specified start and end dates.
        /// </returns>
        public async Task<List<Appointment>> GetAppointmentsByDateRangeAsync(DateTime start, DateTime end)
        {
            DateOnly startDate = DateOnly.FromDateTime(start);
            DateOnly endDate = DateOnly.FromDateTime(end);

            return await _db.Appointments
                .Where(a => a.AppointmentDate >= startDate && a.AppointmentDate <= endDate)
                .AsNoTracking()
                .ToListAsync();
        }

        /// <summary>
        /// Retrieves all appointments scheduled for a specific date.
        /// </summary>
        /// <param name="date">The target date to filter appointments by.</param>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities scheduled on the given date.
        /// </returns>
        public async Task<List<Appointment>> GetByDateAsync(DateTime date)
        {
            DateOnly targetDate = DateOnly.FromDateTime(date);

            return await _db.Appointments
                .Where(a => a.AppointmentDate == targetDate)
                .AsNoTracking()
                .ToListAsync();
        }

        /// <summary>
        /// Retrieves all appointments associated with a specific doctor.
        /// </summary>
        /// <param name="doctorId">The doctor's unique identifier.</param>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities for the specified doctor.
        /// </returns>
        /// <exception cref="NotImplementedException">Thrown when method is not implemented.</exception>
        public Task<List<Appointment>> GetByDoctorIdAsync(int doctorId)
        {
            throw new NotImplementedException();
        }

        /// <summary>
        /// Retrieves all appointments filtered by a specific status (e.g., Pending, Completed, Cancelled).
        /// </summary>
        /// <param name="status">The appointment status to filter by.</param>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities matching the given status.
        /// </returns>
        /// <exception cref="NotImplementedException">Thrown when method is not implemented.</exception>
        public Task<List<Appointment>> GetByStatusAsync(string status)
        {
            throw new NotImplementedException();
        }

        /// <summary>
        /// Retrieves all appointments ordered by their appointment date.
        /// </summary>
        /// <returns>
        /// A list of <see cref="Appointment"/> entities sorted by date.
        /// </returns>
        /// <exception cref="NotImplementedException">Thrown when method is not implemented.</exception>
        public Task<List<Appointment>> GetAppointmentsOrderedByDateAsync()
        {
            throw new NotImplementedException();
        }
    }
}
