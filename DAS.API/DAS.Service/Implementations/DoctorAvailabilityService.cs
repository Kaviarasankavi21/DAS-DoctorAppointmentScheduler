// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Implementation
// File         : DoctorAvailabilityService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Implements business logic for managing DoctorAvailability entities,
//                providing CRUD operations and data mappings through repository interfaces.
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
    /// Service implementation responsible for managing <see cref="DoctorAvailability"/> entities.
    /// Provides CRUD operations and data transformation between DTOs and domain models.
    /// </summary>
    public class DoctorAvailabilityService : IDoctorAvailabilityService
    {
        private readonly IDoctorAvailabilityRepository _repo;

        /// <summary>
        /// Initializes a new instance of the <see cref="DoctorAvailabilityService"/> class.
        /// </summary>
        /// <param name="repo">The repository interface used for accessing doctor availability data.</param>
        public DoctorAvailabilityService(IDoctorAvailabilityRepository repo)
        {
            _repo = repo;
        }

        /// <summary>
        /// Adds a new doctor availability record asynchronously.
        /// </summary>
        /// <param name="dto">The <see cref="DoctorAvailabilitydto"/> object containing availability details.</param>
        /// <returns>The newly created <see cref="DoctorAvailabilitydto"/> record.</returns>
        public async Task<DoctorAvailabilitydto> AddAsync(DoctorAvailabilitydto dto)
        {
            var entity = ToEntity(dto);
            var created = await _repo.AddAsync(entity);
            return ToDto(created);
        }

        /// <summary>
        /// Deletes a doctor availability record asynchronously based on its ID.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor availability record to delete.</param>
        public async Task DeleteAsync(int id) => await _repo.DeleteAsync(id);

        /// <summary>
        /// Retrieves all doctor availability records asynchronously.
        /// </summary>
        /// <returns>A list of <see cref="DoctorAvailabilitydto"/> representing all doctor availabilities.</returns>
        public async Task<List<DoctorAvailabilitydto>> GetAllAsync()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(ToDto).ToList();
        }

        /// <summary>
        /// Retrieves all availability records for a specific doctor asynchronously.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>A list of <see cref="DoctorAvailabilitydto"/> records for the given doctor.</returns>
        public async Task<List<DoctorAvailabilitydto>> GetByDoctorIdAsync(int doctorId)
        {
            var list = await _repo.GetByDoctorIdAsync(doctorId);
            return list.Select(ToDto).ToList();
        }

        /// <summary>
        /// Retrieves a specific doctor availability record asynchronously by ID.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor availability record.</param>
        /// <returns>
        /// The <see cref="DoctorAvailabilitydto"/> if found; otherwise, <c>null</c>.
        /// </returns>
        public async Task<DoctorAvailabilitydto?> GetByIdAsync(int id)
        {
            var entity = await _repo.GetByIdAsync(id);
            return entity == null ? null : ToDto(entity);
        }

        /// <summary>
        /// Updates an existing doctor availability record asynchronously.
        /// </summary>
        /// <param name="dto">The <see cref="DoctorAvailabilitydto"/> containing updated availability details.</param>
        public async Task UpdateAsync(DoctorAvailabilitydto dto)
        {
            var entity = ToEntity(dto);
            await _repo.UpdateAsync(entity);
        }

        #region DTO ↔ Entity Mapping

        /// <summary>
        /// Converts a <see cref="DoctorAvailability"/> entity to its corresponding <see cref="DoctorAvailabilitydto"/>.
        /// </summary>
        private static DoctorAvailabilitydto ToDto(DoctorAvailability a) => new DoctorAvailabilitydto
        {
            Availabilityid = a.Availabilityid,
            Doctorid = (int)a.Doctorid,
            AvailableDate = a.AvailableDate,
            StartTime = a.StartTime,
            EndTime = a.EndTime,
            IsAvailable = (bool)a.IsAvailable
        };

        /// <summary>
        /// Converts a <see cref="DoctorAvailabilitydto"/> to its corresponding <see cref="DoctorAvailability"/> entity.
        /// </summary>
        private static DoctorAvailability ToEntity(DoctorAvailabilitydto a) => new DoctorAvailability
        {
            Availabilityid = a.Availabilityid,
            Doctorid = a.Doctorid,
            AvailableDate = a.AvailableDate,
            StartTime = a.StartTime,
            EndTime = a.EndTime,
            IsAvailable = a.IsAvailable
        };

        #endregion
    }
}
