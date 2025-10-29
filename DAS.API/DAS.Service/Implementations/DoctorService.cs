// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Implementation
// File         : DoctorService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Implements business logic for managing Doctor entities, handling validations and CRUD
//                operations through repository interfaces with DTO mapping.
// ====================================================================================================

using DAS.Application.DTO;
using DAS.Domain.Models;
using DAS.Infrastructure.RepositoryInterface;
using DAS.Service.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace DAS.Service.Implementations
{
    /// <summary>
    /// Service implementation for managing <see cref="Doctor"/> entities.
    /// Handles operations like create, read, update, and delete (CRUD) with validation and mapping.
    /// </summary>
    public class DoctorService : IDoctorService
    {
        private readonly IDoctorRepository _repo;
        private readonly IUserRepository _users;

        /// <summary>
        /// Initializes a new instance of the <see cref="DoctorService"/> class.
        /// </summary>
        /// <param name="repo">Doctor repository for data access.</param>
        /// <param name="users">User repository for user validation.</param>
        public DoctorService(IDoctorRepository repo, IUserRepository users)
        {
            _repo = repo;
            _users = users;
        }

        /// <summary>
        /// Adds a new doctor record asynchronously after validating User existence.
        /// </summary>
        /// <param name="dto">The <see cref="Doctordto"/> containing doctor details.</param>
        /// <returns>The newly created <see cref="Doctordto"/> record.</returns>
        /// <exception cref="System.ArgumentException">Thrown if Userid is invalid.</exception>
        public async Task<Doctordto> AddAsync(Doctordto dto)
        {
            if (dto.Userid.HasValue)
            {
                var user = await _users.GetByIdAsync(dto.Userid.Value);
                if (user == null)
                    throw new System.ArgumentException("Invalid Userid. User does not exist.");
            }

            var entity = ToEntity(dto);
            var created = await _repo.AddAsync(entity);
            return ToDto(created);
        }

        /// <summary>
        /// Deletes a doctor record asynchronously by ID.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor to delete.</param>
        public async Task DeleteAsync(int id) => await _repo.DeleteAsync(id);

        /// <summary>
        /// Retrieves all doctor records asynchronously.
        /// </summary>
        /// <returns>A list of <see cref="Doctordto"/> objects representing all doctors.</returns>
        public async Task<List<Doctordto>> GetAllAsync()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(ToDto).ToList();
        }

        /// <summary>
        /// Retrieves a specific doctor record by ID asynchronously.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor.</param>
        /// <returns>The <see cref="Doctordto"/> if found; otherwise, <c>null</c>.</returns>
        public async Task<Doctordto?> GetByIdAsync(int id)
        {
            var entity = await _repo.GetByIdAsync(id);
            return entity == null ? null : ToDto(entity);
        }

        /// <summary>
        /// Updates an existing doctor record asynchronously after validating User existence.
        /// </summary>
        /// <param name="dto">The <see cref="Doctordto"/> containing updated doctor details.</param>
        /// <exception cref="System.ArgumentException">Thrown if Userid is invalid.</exception>
        public async Task UpdateAsync(Doctordto dto)
        {
            if (dto.Userid.HasValue)
            {
                var user = await _users.GetByIdAsync(dto.Userid.Value);
                if (user == null)
                    throw new System.ArgumentException("Invalid Userid. User does not exist.");
            }

            var entity = ToEntity(dto);
            await _repo.UpdateAsync(entity);
        }

        #region DTO ↔ Entity Mapping

        /// <summary>
        /// Converts a <see cref="Doctor"/> entity to its corresponding <see cref="Doctordto"/>.
        /// </summary>
        private static Doctordto ToDto(Doctor d) => new Doctordto
        {
            Doctorid = d.Doctorid,
            Userid = d.Userid,
            Firstname = d.Firstname,
            Lastname = d.Lastname,
            Specialization = d.Specialization,
            Qualification = d.Qualification,
            Yearsofexperience = d.Yearsofexperience,
            Consultationfee = d.Consultationfee,
            Gender = d.Gender,
            Dob = d.Dob,
            Phone = d.Phone,
            Address = d.Address,
            AvailabilityStart = d.AvailabilityStart,
            AvailabilityEnd = d.AvailabilityEnd
        };

        /// <summary>
        /// Converts a <see cref="Doctordto"/> to its corresponding <see cref="Doctor"/> entity.
        /// </summary>
        private static Doctor ToEntity(Doctordto d) => new Doctor
        {
            Doctorid = d.Doctorid,
            Userid = d.Userid,
            Firstname = d.Firstname,
            Lastname = d.Lastname,
            Specialization = d.Specialization,
            Qualification = d.Qualification,
            Yearsofexperience = d.Yearsofexperience,
            Consultationfee = d.Consultationfee,
            Gender = d.Gender,
            Dob = d.Dob,
            Phone = d.Phone,
            Address = d.Address,
            AvailabilityStart = d.AvailabilityStart,
            AvailabilityEnd = d.AvailabilityEnd
        };

        #endregion
    }
}
