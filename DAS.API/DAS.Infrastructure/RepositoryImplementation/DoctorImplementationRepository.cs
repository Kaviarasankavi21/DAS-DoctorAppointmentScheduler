// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Implementation
// File         : DoctorImplementationRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Repository implementation responsible for performing database operations 
//                related to the Doctor entity using Entity Framework Core. This class provides 
//                methods for adding, updating, retrieving, and deleting doctor records efficiently.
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
    /// Repository implementation for managing <see cref="Doctor"/> entities.
    /// Provides CRUD operations to interact with the Doctors table in the database.
    /// </summary>
    public class DoctorImplementationRepository : IDoctorRepository
    {
        private readonly DasContext _db;

        /// <summary>
        /// Initializes a new instance of the <see cref="DoctorImplementationRepository"/> class.
        /// </summary>
        /// <param name="db">The database context used for data access.</param>
        public DoctorImplementationRepository(DasContext db)
        {
            _db = db;
        }

        /// <summary>
        /// Adds a new <see cref="Doctor"/> entity to the database asynchronously.
        /// </summary>
        /// <param name="entity">The doctor entity to be added.</param>
        /// <returns>The newly created <see cref="Doctor"/> entity.</returns>
        public async Task<Doctor> AddAsync(Doctor entity)
        {
            _db.Doctors.Add(entity);
            await _db.SaveChangesAsync();
            return entity;
        }

        /// <summary>
        /// Deletes a <see cref="Doctor"/> record from the database by its ID.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor to delete.</param>
        public async Task DeleteAsync(int id)
        {
            var found = await _db.Doctors.FindAsync(id);
            if (found != null)
            {
                _db.Doctors.Remove(found);
                await _db.SaveChangesAsync();
            }
        }

        /// <summary>
        /// Retrieves all <see cref="Doctor"/> records from the database asynchronously.
        /// </summary>
        /// <returns>A list of all doctors.</returns>
        public async Task<List<Doctor>> GetAllAsync()
        {
            return await _db.Doctors.AsNoTracking().ToListAsync();
        }

        /// <summary>
        /// Retrieves a single <see cref="Doctor"/> record by its unique ID.
        /// </summary>
        /// <param name="id">The doctor ID to retrieve.</param>
        /// <returns>The matching <see cref="Doctor"/> entity if found; otherwise, null.</returns>
        public async Task<Doctor?> GetByIdAsync(int id)
        {
            return await _db.Doctors.AsNoTracking().FirstOrDefaultAsync(d => d.Doctorid == id);
        }

        /// <summary>
        /// Updates an existing <see cref="Doctor"/> record in the database asynchronously.
        /// </summary>
        /// <param name="entity">The doctor entity containing updated information.</param>
        public async Task UpdateAsync(Doctor entity)
        {
            _db.Entry(entity).State = EntityState.Modified;
            await _db.SaveChangesAsync();
        }
    }
}
