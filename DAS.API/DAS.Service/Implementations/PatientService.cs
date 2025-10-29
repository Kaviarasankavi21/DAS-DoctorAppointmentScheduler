// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Implementation
// File         : PatientService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Implements business logic for managing Patient entities, providing CRUD operations 
//                through repository interaction and DTO mapping.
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
    /// Service class responsible for handling patient-related business logic.
    /// Provides CRUD operations by interacting with the repository layer and performing validation.
    /// </summary>
    public class PatientService : IPatientService
    {
        private readonly IPatientRepository _repo;

        /// <summary>
        /// Initializes a new instance of the <see cref="PatientService"/> class.
        /// </summary>
        /// <param name="repo">Repository interface for patient-related data access operations.</param>
        public PatientService(IPatientRepository repo)
        {
            _repo = repo;
        }

        /// <summary>
        /// Adds a new patient record after validation.
        /// </summary>
        /// <param name="dto">Patient data transfer object containing details to be added.</param>
        /// <returns>Returns the newly created patient record as a <see cref="Patientdto"/>.</returns>
        public async Task<Patientdto> AddAsync(Patientdto dto)
        {
            Validate(dto);
            var entity = ToEntity(dto);
            var created = await _repo.AddAsync(entity);
            return ToDto(created);
        }

        /// <summary>
        /// Deletes an existing patient record by ID.
        /// </summary>
        /// <param name="id">Unique identifier of the patient.</param>
        public async Task DeleteAsync(int id) => await _repo.DeleteAsync(id);

        /// <summary>
        /// Retrieves all patient records.
        /// </summary>
        /// <returns>Returns a list of all patients as <see cref="Patientdto"/> objects.</returns>
        public async Task<List<Patientdto>> GetAllAsync()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(ToDto).ToList();
        }

        /// <summary>
        /// Retrieves a specific patient record by ID.
        /// </summary>
        /// <param name="id">Unique identifier of the patient.</param>
        /// <returns>Returns a <see cref="Patientdto"/> if found; otherwise null.</returns>
        public async Task<Patientdto?> GetByIdAsync(int id)
        {
            var entity = await _repo.GetByIdAsync(id);
            return entity == null ? null : ToDto(entity);
        }

        /// <summary>
        /// Updates an existing patient record after validation.
        /// </summary>
        /// <param name="dto">Updated patient details.</param>
        public async Task UpdateAsync(Patientdto dto)
        {
            Validate(dto);
            var entity = ToEntity(dto);
            await _repo.UpdateAsync(entity);
        }

        /// <summary>
        /// Converts a <see cref="Patient"/> entity to a <see cref="Patientdto"/>.
        /// </summary>
        /// <param name="p">Patient entity retrieved from the database.</param>
        /// <returns>Returns the mapped <see cref="Patientdto"/> object.</returns>
        private static Patientdto ToDto(Patient p) => new Patientdto
        {
            Patientid = p.Patientid,
            Userid = p.Userid,
            FirstName = p.FirstName,
            LastName = p.LastName,
            Gender = p.Gender,
            // Dob = p.Dob, // Commented out - column doesn't exist in database
            Phone = p.Phone,
            Address = p.Address,
            BloodGroup = p.BloodGroup,
            EmergencyContact = p.EmergencyContact
        };

        /// <summary>
        /// Converts a <see cref="Patientdto"/> object to a <see cref="Patient"/> entity.
        /// </summary>
        /// <param name="p">Patient data transfer object.</param>
        /// <returns>Returns the mapped <see cref="Patient"/> entity for database operations.</returns>
        private static Patient ToEntity(Patientdto p) => new Patient
        {
            Patientid = p.Patientid,
            Userid = p.Userid,
            FirstName = p.FirstName,
            LastName = p.LastName,
            Gender = p.Gender,
            // Dob = p.Dob, // Commented out - column doesn't exist in database
            Phone = p.Phone,
            Address = p.Address,
            BloodGroup = p.BloodGroup,
            EmergencyContact = p.EmergencyContact
        };

        /// <summary>
        /// Validates patient data fields before saving or updating records.
        /// Ensures text fields do not exceed defined character limits.
        /// </summary>
        /// <param name="p">Patient data transfer object to validate.</param>
        /// <exception cref="System.ArgumentException">Thrown when field values exceed the defined length limits.</exception>
        private static void Validate(Patientdto p)
        {
            if (!string.IsNullOrEmpty(p.FirstName) && p.FirstName.Length > 7)
                throw new System.ArgumentException("FirstName exceeds maximum length of 7 characters.");
            if (!string.IsNullOrEmpty(p.LastName) && p.LastName.Length > 6)
                throw new System.ArgumentException("LastName exceeds maximum length of 6 characters.");
            if (!string.IsNullOrEmpty(p.Gender) && p.Gender.Length > 6)
                throw new System.ArgumentException("Gender exceeds maximum length of 6 characters.");
            if (!string.IsNullOrEmpty(p.Phone) && p.Phone.Length > 10)
                throw new System.ArgumentException("Phone exceeds maximum length of 10 characters.");
            if (!string.IsNullOrEmpty(p.BloodGroup) && p.BloodGroup.Length > 10)
                throw new System.ArgumentException("BloodGroup exceeds maximum length of 10 characters.");
            if (!string.IsNullOrEmpty(p.EmergencyContact) && p.EmergencyContact.Length > 10)
                throw new System.ArgumentException("EmergencyContact exceeds maximum length of 10 characters.");
        }
    }
}
