// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Interface
// File         : IAppointmentHistoryService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines service layer contracts for managing AppointmentHistory entities,
//                providing CRUD operations and retrieval of appointment history records
//                filtered by doctor or patient identifiers.
// ====================================================================================================

using DAS.Application.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.Service.Interfaces
{
    /// <summary>
    /// Defines the contract for managing appointment history operations.
    /// </summary>
    /// <remarks>
    /// Provides asynchronous methods for handling appointment history data including 
    /// retrieval, creation, updating, and deletion of historical appointment records.
    /// </remarks>
    public interface IAppointmentHistoryService
    {
        /// <summary>
        /// Retrieves all appointment history records.
        /// </summary>
        /// <returns>A list of <see cref="AppointmentHistorydto"/> representing all appointment histories.</returns>
        Task<List<AppointmentHistorydto>> GetAllAsync();

        /// <summary>
        /// Retrieves a specific appointment history record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment history record.</param>
        /// <returns>
        /// A <see cref="AppointmentHistorydto"/> object if found; otherwise, <c>null</c>.
        /// </returns>
        Task<AppointmentHistorydto?> GetByIdAsync(int id);

        /// <summary>
        /// Retrieves all appointment history records associated with a specific doctor.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>
        /// A list of <see cref="AppointmentHistorydto"/> associated with the given doctor.
        /// </returns>
        Task<List<AppointmentHistorydto>> GetByDoctorIdAsync(int doctorId);

        /// <summary>
        /// Retrieves all appointment history records associated with a specific patient.
        /// </summary>
        /// <param name="patientId">The unique identifier of the patient.</param>
        /// <returns>
        /// A list of <see cref="AppointmentHistorydto"/> associated with the given patient.
        /// </returns>
        Task<List<AppointmentHistorydto>> GetByPatientIdAsync(int patientId);

        /// <summary>
        /// Adds a new appointment history record to the system.
        /// </summary>
        /// <param name="dto">A <see cref="AppointmentHistorydto"/> containing appointment history details.</param>
        /// <returns>
        /// The newly created <see cref="AppointmentHistorydto"/> object.
        /// </returns>
        Task<AppointmentHistorydto> AddAsync(AppointmentHistorydto dto);

        /// <summary>
        /// Updates an existing appointment history record.
        /// </summary>
        /// <param name="dto">A <see cref="AppointmentHistorydto"/> object with updated details.</param>
        Task UpdateAsync(AppointmentHistorydto dto);

        /// <summary>
        /// Deletes an appointment history record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment history record to delete.</param>
        Task DeleteAsync(int id);
    }
}
