// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Interface
// File         : IPatientService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines the contract for managing Patient entities, providing CRUD operations 
//                for patient data management within the Doctor Appointment Scheduler system.
// ====================================================================================================

using DAS.Application.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.Service.Interfaces
{
    /// <summary>
    /// Defines the service interface for managing patients within the Doctor Appointment Scheduler.
    /// </summary>
    /// <remarks>
    /// This interface provides asynchronous methods for creating, reading, updating, 
    /// and deleting <see cref="Patientdto"/> objects. 
    /// It acts as an abstraction between the controller and repository layers.
    /// </remarks>
    public interface IPatientService
    {
        /// <summary>
        /// Retrieves all patients from the system.
        /// </summary>
        /// <returns>A list of <see cref="Patientdto"/> representing all registered patients.</returns>
        Task<List<Patientdto>> GetAllAsync();

        /// <summary>
        /// Retrieves a specific patient by their unique identifier.
        /// </summary>
        /// <param name="id">The unique ID of the patient.</param>
        /// <returns>
        /// The corresponding <see cref="Patientdto"/> if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Patientdto?> GetByIdAsync(int id);

        /// <summary>
        /// Adds a new patient record to the system.
        /// </summary>
        /// <param name="dto">The <see cref="Patientdto"/> object containing patient details.</param>
        /// <returns>
        /// The newly created <see cref="Patientdto"/> after persistence.
        /// </returns>
        Task<Patientdto> AddAsync(Patientdto dto);

        /// <summary>
        /// Updates an existing patient’s information.
        /// </summary>
        /// <param name="dto">The <see cref="Patientdto"/> object containing updated patient details.</param>
        Task UpdateAsync(Patientdto dto);

        /// <summary>
        /// Deletes a patient record from the system by ID.
        /// </summary>
        /// <param name="id">The unique ID of the patient to delete.</param>
        Task DeleteAsync(int id);
    }
}
