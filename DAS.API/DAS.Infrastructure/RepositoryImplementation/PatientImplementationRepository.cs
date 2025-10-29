// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Implementation
// File         : PatientImplementationRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Repository implementation responsible for performing database operations 
//                related to the Patient entity using Entity Framework Core. This class provides 
//                methods for CRUD operations, searching patients by various attributes, and 
//                advanced query functionalities for better data management.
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
    /// Repository implementation for managing <see cref="Patient"/> entities.
    /// Provides CRUD operations and advanced query methods for patient records.
    /// </summary>
    public class PatientImplementationRepository : IPatientRepository
    {
        private readonly DasContext _db;

        /// <summary>
        /// Initializes a new instance of the <see cref="PatientImplementationRepository"/> class.
        /// </summary>
        /// <param name="db">The database context used to interact with the data source.</param>
        public PatientImplementationRepository(DasContext db)
        {
            _db = db;
        }

        /// <summary>
        /// Adds a new <see cref="Patient"/> record to the database asynchronously.
        /// </summary>
        /// <param name="entity">The patient entity to add.</param>
        /// <returns>The newly created <see cref="Patient"/> entity.</returns>
        public async Task<Patient> AddAsync(Patient entity)
        {
            _db.Patients.Add(entity);
            await _db.SaveChangesAsync();
            return entity;
        }

        /// <summary>
        /// Updates an existing <see cref="Patient"/> record in the database asynchronously.
        /// </summary>
        /// <param name="entity">The patient entity containing updated data.</param>
        public async Task UpdateAsync(Patient entity)
        {
            _db.Entry(entity).State = EntityState.Modified;
            await _db.SaveChangesAsync();
        }

        /// <summary>
        /// Deletes a <see cref="Patient"/> record by its unique identifier.
        /// </summary>
        /// <param name="id">The ID of the patient to delete.</param>
        public async Task DeleteAsync(int id)
        {
            var found = await _db.Patients.FindAsync(id);
            if (found != null)
            {
                _db.Patients.Remove(found);
                await _db.SaveChangesAsync();
            }
        }

        /// <summary>
        /// Retrieves a single <see cref="Patient"/> record by its unique identifier.
        /// </summary>
        /// <param name="id">The ID of the patient to retrieve.</param>
        /// <returns>The <see cref="Patient"/> entity if found; otherwise, null.</returns>
        public async Task<Patient?> GetByIdAsync(int id)
        {
            return await _db.Patients
                .AsNoTracking()
                .FirstOrDefaultAsync(p => p.Patientid == id);
        }

        /// <summary>
        /// Retrieves all <see cref="Patient"/> records from the database asynchronously.
        /// </summary>
        /// <returns>A list of all patients.</returns>
        public async Task<List<Patient>> GetAllAsync()
        {
            return await _db.Patients
                .AsNoTracking()
                .ToListAsync();
        }

        /// <summary>
        /// Searches for patients by name or email (supports partial matches).
        /// </summary>
        /// <param name="search">The text to search by (first name, last name, or email).</param>
        /// <returns>A list of matching <see cref="Patient"/> records.</returns>
        public async Task<List<Patient>> GetPatientsByNameOrEmailAsync(string search)
        {
            return await _db.Patients
                .AsNoTracking()
                .Where(p => (p.FirstName != null && p.FirstName.Contains(search)) ||
                            (p.LastName != null && p.LastName.Contains(search)) ||
                            (p.User != null && p.User.Email != null && p.User.Email.Contains(search)))
                .ToListAsync();
        }

        /// <summary>
        /// Retrieves all patients ordered alphabetically by first and last name.
        /// </summary>
        /// <returns>A list of patients sorted by name.</returns>
        public async Task<List<Patient>> GetPatientsOrderedByNameAsync()
        {
            return await _db.Patients
                .AsNoTracking()
                .OrderBy(p => p.FirstName)
                .ThenBy(p => p.LastName)
                .ToListAsync();
        }

        /// <summary>
        /// Retrieves a patient by their phone number.
        /// </summary>
        /// <param name="phone">The patient's phone number.</param>
        /// <returns>The matching <see cref="Patient"/> if found; otherwise, null.</returns>
        public async Task<Patient?> GetByPhoneAsync(string phone)
        {
            return await _db.Patients
                .AsNoTracking()
                .FirstOrDefaultAsync(p => p.Phone == phone);
        }

        /// <summary>
        /// Retrieves all patients matching a given first name.
        /// </summary>
        /// <param name="firstName">The first name to search for.</param>
        /// <returns>A list of <see cref="Patient"/> records with the specified first name.</returns>
        public async Task<List<Patient>> GetByFirstNameAsync(string firstName)
        {
            return await _db.Patients
                .AsNoTracking()
                .Where(p => p.FirstName == firstName)
                .ToListAsync();
        }

        /// <summary>
        /// Retrieves a patient by their email address.
        /// </summary>
        /// <param name="email">The patient's email address.</param>
        /// <returns>The matching <see cref="Patient"/> if found; otherwise, null.</returns>
        public async Task<Patient?> GetByEmailAsync(string email)
        {
            return await _db.Patients
                .AsNoTracking()
                .FirstOrDefaultAsync(p => p.User != null && p.User.Email == email);
        }

        // NOTE:
        // Methods for retrieving patients by registration date were removed 
        // because the 'registration_date' column does not exist in the database.
    }
}
