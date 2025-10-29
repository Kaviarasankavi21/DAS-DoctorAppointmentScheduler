// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Implementation
// File         : AppointmentHistoryImplementationRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Repository implementation for managing AppointmentHistory entities.
//                Provides CRUD operations and methods for retrieving appointment history records
//                along with their related Appointment data using Entity Framework Core.
// ====================================================================================================
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAS.Domain.Models;
using DAS.Infrastructure.RepositoryInterface;
using Microsoft.EntityFrameworkCore;

namespace DAS.Infrastructure.RepositoryImplementation
{
    /// <summary>
    /// Repository implementation for handling operations related to <see cref="AppointmentHistory"/> entities.
    /// Provides CRUD operations and retrieval methods with related appointment data.
    /// </summary>
    public class AppointmentHistoryImplementationRepository : IAppointmentHistoryRepository
    {
        private readonly DasContext _db;

        /// <summary>
        /// Initializes a new instance of the <see cref="AppointmentHistoryImplementationRepository"/> class.
        /// </summary>
        /// <param name="db">The database context used to interact with appointment history data.</param>
        public AppointmentHistoryImplementationRepository(DasContext db)
        {
            _db = db;
        }

        /// <summary>
        /// Adds a new appointment history record asynchronously.
        /// </summary>
        /// <param name="entity">The <see cref="AppointmentHistory"/> entity to be added.</param>
        /// <returns>The newly added <see cref="AppointmentHistory"/> entity.</returns>
        public async Task<AppointmentHistory> AddAsync(AppointmentHistory entity)
        {
            _db.AppointmentHistories.Add(entity);
            await _db.SaveChangesAsync();
            return entity;
        }

        /// <summary>
        /// Deletes an appointment history record from the database based on its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment history record to delete.</param>
        public async Task DeleteAsync(int id)
        {
            var found = await _db.AppointmentHistories.FindAsync(id);
            if (found != null)
            {
                _db.AppointmentHistories.Remove(found);
                await _db.SaveChangesAsync();
            }
        }

        /// <summary>
        /// Retrieves all appointment history records asynchronously, including their related appointments.
        /// </summary>
        /// <returns>A list of <see cref="AppointmentHistory"/> entities with their associated appointments.</returns>
        public async Task<List<AppointmentHistory>> GetAllAsync()
        {
            return await _db.AppointmentHistories.AsNoTracking()
                .Include(h => h.Appointment)
                .ToListAsync();
        }

        /// <summary>
        /// Retrieves a specific appointment history record by its unique identifier, including its related appointment.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment history record.</param>
        /// <returns>
        /// The <see cref="AppointmentHistory"/> entity if found; otherwise, <c>null</c>.
        /// </returns>
        public async Task<AppointmentHistory?> GetByIdAsync(int id)
        {
            return await _db.AppointmentHistories.AsNoTracking()
                .Include(h => h.Appointment)
                .FirstOrDefaultAsync(a => a.Historyid == id);
        }

        /// <summary>
        /// Updates an existing appointment history record asynchronously.
        /// </summary>
        /// <param name="entity">The <see cref="AppointmentHistory"/> entity with updated values.</param>
        public async Task UpdateAsync(AppointmentHistory entity)
        {
            _db.Entry(entity).State = EntityState.Modified;
            await _db.SaveChangesAsync();
        }
    }
}
