// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Implementation
// File         : AppointmentHistoryService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Implements business logic for managing AppointmentHistory entities,
//                including CRUD operations, filtering by Doctor or Patient, and
//                ensuring consistent date handling.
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
    /// Provides implementation of the business logic for managing <see cref="AppointmentHistory"/> records.
    /// </summary>
    /// <remarks>
    /// This service supports CRUD operations and retrieval of history by Doctor ID or Patient ID,
    /// interacting with the <see cref="IAppointmentHistoryRepository"/> for data persistence.
    /// </remarks>
    public class AppointmentHistoryService : IAppointmentHistoryService
    {
        private readonly IAppointmentHistoryRepository _repo;

        /// <summary>
        /// Initializes a new instance of the <see cref="AppointmentHistoryService"/> class.
        /// </summary>
        /// <param name="repo">The repository used for accessing and managing appointment history data.</param>
        public AppointmentHistoryService(IAppointmentHistoryRepository repo)
        {
            _repo = repo;
        }

        /// <summary>
        /// Adds a new appointment history record to the database.
        /// </summary>
        /// <param name="dto">The data transfer object representing the appointment history entry.</param>
        /// <returns>The newly created <see cref="AppointmentHistorydto"/> record.</returns>
        public async Task<AppointmentHistorydto> AddAsync(AppointmentHistorydto dto)
        {
            var entity = ToEntity(dto);
            var created = await _repo.AddAsync(entity);
            return ToDto(created);
        }

        /// <summary>
        /// Deletes an appointment history record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique ID of the appointment history record to delete.</param>
        public async Task DeleteAsync(int id) => await _repo.DeleteAsync(id);

        /// <summary>
        /// Retrieves all appointment history records from the database.
        /// </summary>
        /// <returns>A list of <see cref="AppointmentHistorydto"/> representing all appointment history records.</returns>
        public async Task<List<AppointmentHistorydto>> GetAllAsync()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(ToDto).ToList();
        }

        /// <summary>
        /// Retrieves an appointment history record by its unique identifier.
        /// </summary>
        /// <param name="id">The unique ID of the history record.</param>
        /// <returns>
        /// The corresponding <see cref="AppointmentHistorydto"/> if found; otherwise, <c>null</c>.
        /// </returns>
        public async Task<AppointmentHistorydto?> GetByIdAsync(int id)
        {
            var entity = await _repo.GetByIdAsync(id);
            return entity == null ? null : ToDto(entity);
        }

        /// <summary>
        /// Retrieves appointment history records associated with a specific doctor.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>A list of <see cref="AppointmentHistorydto"/> records linked to the specified doctor.</returns>
        public async Task<List<AppointmentHistorydto>> GetByDoctorIdAsync(int doctorId)
        {
            var list = await _repo.GetAllAsync();

            // Filter history by doctor ID through related appointment
            var doctorHistory = list.Where(h => h.Appointment?.Doctorid == doctorId).ToList();
            return doctorHistory.Select(ToDto).ToList();
        }

        /// <summary>
        /// Retrieves appointment history records associated with a specific patient.
        /// </summary>
        /// <param name="patientId">The unique identifier of the patient.</param>
        /// <returns>A list of <see cref="AppointmentHistorydto"/> records linked to the specified patient.</returns>
        public async Task<List<AppointmentHistorydto>> GetByPatientIdAsync(int patientId)
        {
            var list = await _repo.GetAllAsync();

            // Filter history by patient ID through related appointment
            var patientHistory = list.Where(h => h.Appointment?.Patientid == patientId).ToList();
            return patientHistory.Select(ToDto).ToList();
        }

        /// <summary>
        /// Updates an existing appointment history record.
        /// </summary>
        /// <param name="dto">The appointment history data transfer object with updated information.</param>
        public async Task UpdateAsync(AppointmentHistorydto dto)
        {
            var entity = ToEntity(dto);
            await _repo.UpdateAsync(entity);
        }

        /// <summary>
        /// Converts an <see cref="AppointmentHistory"/> entity into an <see cref="AppointmentHistorydto"/>.
        /// </summary>
        /// <param name="a">The appointment history entity.</param>
        /// <returns>The equivalent <see cref="AppointmentHistorydto"/>.</returns>
        private static AppointmentHistorydto ToDto(AppointmentHistory a) => new AppointmentHistorydto
        {
            Historyid = a.Historyid,
            Appointmentid = a.Appointmentid,
            Action = a.Action,
            ActionDate = a.ActionDate,
            Remarks = a.Remarks
        };

        /// <summary>
        /// Converts an <see cref="AppointmentHistorydto"/> into an <see cref="AppointmentHistory"/> entity.
        /// </summary>
        /// <param name="a">The appointment history DTO.</param>
        /// <returns>The equivalent <see cref="AppointmentHistory"/> entity.</returns>
        private static AppointmentHistory ToEntity(AppointmentHistorydto a) => new AppointmentHistory
        {
            Historyid = a.Historyid,
            Appointmentid = a.Appointmentid,
            Action = a.Action,
            ActionDate = Sanitize(a.ActionDate),
            Remarks = a.Remarks
        };

        /// <summary>
        /// Ensures that a <see cref="System.DateTime"/> value is properly formatted and kind-specified.
        /// </summary>
        /// <param name="dt">The nullable date value to sanitize.</param>
        /// <returns>
        /// A <see cref="System.DateTime"/> value with <see cref="System.DateTimeKind.Unspecified"/>,
        /// or <c>null</c> if no date is provided.
        /// </returns>
        private static System.DateTime? Sanitize(System.DateTime? dt)
        {
            if (dt == null) return null;
            return System.DateTime.SpecifyKind(dt.Value, System.DateTimeKind.Unspecified);
        }
    }
}
