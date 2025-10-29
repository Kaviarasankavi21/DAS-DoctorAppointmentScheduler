// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Implementation
// File         : DoctorAvailabilityImplementationRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Repository implementation responsible for performing database operations 
//                related to the DoctorAvailability entity using Entity Framework Core. 
//                This class provides methods for adding, updating, retrieving, and deleting 
//                doctor availability records efficiently.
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
    /// Repository implementation for managing <see cref="DoctorAvailability"/> entities.
    /// Provides CRUD operations and query methods related to doctor availability records.
    /// </summary>
    public class DoctorAvailabilityImplementationRepository : IDoctorAvailabilityRepository
    {
        private readonly DasContext _db;

        /// <summary>
        /// Initializes a new instance of the <see cref="DoctorAvailabilityImplementationRepository"/> class.
        /// </summary>
        /// <param name="db">The database context used for accessing data.</param>
        public DoctorAvailabilityImplementationRepository(DasContext db)
        {
            _db = db;
        }

        /// <summary>
        /// Adds a new <see cref="DoctorAvailability"/> record to the database asynchronously.
        /// </summary>
        /// <param name="entity">The doctor availability entity to add.</param>
        /// <returns>The newly added <see cref="DoctorAvailability"/> entity.</returns>
        public async Task<DoctorAvailability> AddAsync(DoctorAvailability entity)
        {
            _db.DoctorAvailabilities.Add(entity);
            await _db.SaveChangesAsync();
            return entity;
        }

        /// <summary>
        /// Deletes a <see cref="DoctorAvailability"/> record from the database using its ID.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor availability record to delete.</param>
        public async Task DeleteAsync(int id)
        {
            var found = await _db.DoctorAvailabilities.FindAsync(id);
            if (found != null)
            {
                _db.DoctorAvailabilities.Remove(found);
                await _db.SaveChangesAsync();
            }
        }

        /// <summary>
        /// Retrieves all <see cref="DoctorAvailability"/> records from the database asynchronously.
        /// </summary>
        /// <returns>A list of all doctor availability records.</returns>
        public async Task<List<DoctorAvailability>> GetAllAsync()
        {
            return await _db.DoctorAvailabilities.AsNoTracking().ToListAsync();
        }

        /// <summary>
        /// Retrieves all <see cref="DoctorAvailability"/> records for a specific doctor.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>
        /// A list of <see cref="DoctorAvailability"/> records for the specified doctor,
        /// ordered by available date and start time.
        /// </returns>
        public async Task<List<DoctorAvailability>> GetByDoctorIdAsync(int doctorId)
        {
            return await _db.DoctorAvailabilities
                .AsNoTracking()
                .Where(a => a.Doctorid == doctorId)
                .OrderBy(a => a.AvailableDate)
                .ThenBy(a => a.StartTime)
                .ToListAsync();
        }

        /// <summary>
        /// Retrieves a <see cref="DoctorAvailability"/> record by its unique ID.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor availability record.</param>
        /// <returns>
        /// The matching <see cref="DoctorAvailability"/> record if found; otherwise, null.
        /// </returns>
        public async Task<DoctorAvailability?> GetByIdAsync(int id)
        {
            return await _db.DoctorAvailabilities.AsNoTracking().FirstOrDefaultAsync(a => a.Availabilityid == id);
        }

        /// <summary>
        /// Updates an existing <see cref="DoctorAvailability"/> record in the database asynchronously.
        /// </summary>
        /// <param name="entity">The doctor availability entity containing updated information.</param>
        public async Task UpdateAsync(DoctorAvailability entity)
        {
            _db.Entry(entity).State = EntityState.Modified;
            await _db.SaveChangesAsync();
        }
    }
}
