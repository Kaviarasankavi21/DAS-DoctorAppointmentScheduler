// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Infrastructure - Repository Implementation
// File         : UserImplementationRepository.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Repository implementation responsible for performing database operations 
//                related to the User entity using Entity Framework Core. This class includes
//                methods for adding, updating, retrieving, and deleting User records, along
//                with automatic handling of CreatedBy, CreatedOn, ModifiedBy, and ModifiedOn fields.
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
    /// Repository implementation for managing <see cref="User"/> entities.
    /// Provides CRUD operations to interact with the Users table in the database.
    /// </summary>
    public class UserImplementationRepository : IUserRepository
    {
        private readonly DasContext _db;

        /// <summary>
        /// Initializes a new instance of the <see cref="UserImplementationRepository"/> class.
        /// </summary>
        /// <param name="db">Database context used for data access.</param>
        public UserImplementationRepository(DasContext db)
        {
            _db = db;
        }

        /// <summary>
        /// Adds a new <see cref="User"/> entity to the database asynchronously.
        /// </summary>
        /// <param name="entity">The <see cref="User"/> object to add.</param>
        /// <returns>The newly created <see cref="User"/> entity.</returns>
        public async Task<User> AddAsync(User entity)
        {
            _db.Users.Add(entity);
            await _db.SaveChangesAsync();
            return entity;
        }

        /// <summary>
        /// Deletes a <see cref="User"/> record from the database by its ID.
        /// </summary>
        /// <param name="id">The unique identifier of the user to delete.</param>
        public async Task DeleteAsync(int id)
        {
            var found = await _db.Users.FindAsync(id);
            if (found != null)
            {
                _db.Users.Remove(found);
                await _db.SaveChangesAsync();
            }
        }

        /// <summary>
        /// Retrieves all <see cref="User"/> records from the database asynchronously.
        /// </summary>
        /// <returns>A list of all users.</returns>
        public async Task<List<User>> GetAllAsync()
        {
            return await _db.Users
                            .AsNoTracking()
                            .ToListAsync();
        }

        /// <summary>
        /// Retrieves a single <see cref="User"/> record by its unique ID.
        /// </summary>
        /// <param name="id">The user ID.</param>
        /// <returns>The matching <see cref="User"/> object if found; otherwise, null.</returns>
        public async Task<User?> GetByIdAsync(int id)
        {
            return await _db.Users
                            .AsNoTracking()
                            .FirstOrDefaultAsync(u => u.Userid == id);
        }

        /// <summary>
        /// Retrieves a <see cref="User"/> record by its username.
        /// </summary>
        /// <param name="username">The username to search for.</param>
        /// <returns>The matching <see cref="User"/> object if found; otherwise, null.</returns>
        public async Task<User?> GetByUsernameAsync(string username)
        {
            return await _db.Users
                            .AsNoTracking()
                            .FirstOrDefaultAsync(u => u.Username == username);
        }

        /// <summary>
        /// Updates an existing <see cref="User"/> entity in the database.
        /// </summary>
        /// <param name="entity">The <see cref="User"/> object containing updated data.</param>
        public async Task UpdateAsync(User entity)
        {
            _db.Entry(entity).State = EntityState.Modified;
            await _db.SaveChangesAsync();
        }
    }
}
