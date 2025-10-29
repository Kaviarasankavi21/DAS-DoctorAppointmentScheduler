// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Interface
// File         : IAppointmentService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Defines service layer contracts for managing Appointment entities, including
//                operations for creation, retrieval, updating, and deletion of appointments.
// ====================================================================================================

using DAS.Application.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.Service.Interfaces
{
    /// <summary>
    /// Defines the contract for managing appointment-related operations.
    /// </summary>
    /// <remarks>
    /// Provides asynchronous methods for handling appointment data including CRUD operations 
    /// and filtered retrieval by doctor or patient identifiers.
    /// </remarks>
    public interface IAppointmentService
    {
        /// <summary>
        /// Retrieves all appointment records.
        /// </summary>
        /// <returns>A list of <see cref="Appointmentdto"/> representing all appointments.</returns>
        Task<List<Appointmentdto>> GetAllAsync();

        /// <summary>
        /// Retrieves a specific appointment by its unique identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment.</param>
        /// <returns>
        /// A <see cref="Appointmentdto"/> object if found; otherwise, <c>null</c>.
        /// </returns>
        Task<Appointmentdto?> GetByIdAsync(int id);

        /// <summary>
        /// Retrieves all appointments associated with a specific patient.
        /// </summary>
        /// <param name="patientId">The unique identifier of the patient.</param>
        /// <returns>
        /// A list of <see cref="Appointmentdto"/> for the given patient.
        /// </returns>
        Task<List<Appointmentdto>> GetByPatientIdAsync(int patientId);

        /// <summary>
        /// Retrieves all appointments associated with a specific doctor.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>
        /// A list of <see cref="Appointmentdto"/> for the given doctor.
        /// </returns>
        Task<List<Appointmentdto>> GetByDoctorIdAsync(int doctorId);

        /// <summary>
        /// Adds a new appointment to the system.
        /// </summary>
        /// <param name="dto">A <see cref="Appointmentdto"/> containing appointment details.</param>
        /// <returns>
        /// The newly created <see cref="Appointmentdto"/> object.
        /// </returns>
        Task<Appointmentdto> AddAsync(Appointmentdto dto);

        /// <summary>
        /// Updates an existing appointment record.
        /// </summary>
        /// <param name="dto">A <see cref="Appointmentdto"/> object with updated appointment details.</param>
        Task UpdateAsync(Appointmentdto dto);

        /// <summary>
        /// Deletes an appointment from the system by its identifier.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment to delete.</param>
        Task DeleteAsync(int id);
    }
}
