// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : Service - Implementation
// File         : AppointmentService.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Implements business logic for managing Appointment entities,
//                including validation, CRUD operations, and normalization of status values.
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
    /// Service implementation that provides business logic for managing <see cref="Appointment"/> entities.
    /// </summary>
    /// <remarks>
    /// Handles validation, CRUD operations, and normalization of appointment status values.
    /// Works with <see cref="IAppointmentRepository"/>, <see cref="IDoctorRepository"/>, 
    /// and <see cref="IPatientRepository"/> for data access.
    /// </remarks>
    public class AppointmentService : IAppointmentService
    {
        private readonly IAppointmentRepository _repo;
        private readonly IDoctorRepository _doctors;
        private readonly IPatientRepository _patients;

        /// <summary>
        /// Initializes a new instance of the <see cref="AppointmentService"/> class.
        /// </summary>
        /// <param name="repo">The appointment repository.</param>
        /// <param name="doctors">The doctor repository.</param>
        /// <param name="patients">The patient repository.</param>
        public AppointmentService(
            IAppointmentRepository repo,
            IDoctorRepository doctors,
            IPatientRepository patients)
        {
            _repo = repo;
            _doctors = doctors;
            _patients = patients;
        }

        /// <summary>
        /// Adds a new appointment to the system after validating the doctor and patient information.
        /// </summary>
        /// <param name="dto">The appointment data transfer object containing appointment details.</param>
        /// <returns>The created <see cref="Appointmentdto"/> instance.</returns>
        /// <exception cref="System.ArgumentException">Thrown when Doctor ID or Patient ID is invalid or missing.</exception>
        public async Task<Appointmentdto> AddAsync(Appointmentdto dto)
        {
            ValidateAppointment(dto);

            var doctor = await _doctors.GetByIdAsync(dto.Doctorid.Value);
            if (doctor == null)
                throw new System.ArgumentException("Invalid Doctorid. Doctor does not exist.");

            var patient = await _patients.GetByIdAsync(dto.Patientid.Value);
            if (patient == null)
                throw new System.ArgumentException("Invalid Patientid. Patient does not exist.");

            var entity = ToEntity(dto);
            var created = await _repo.AddAsync(entity);
            return ToDto(created);
        }

        /// <summary>
        /// Deletes an appointment by its unique identifier.
        /// </summary>
        /// <param name="id">The appointment ID to delete.</param>
        public async Task DeleteAsync(int id) => await _repo.DeleteAsync(id);

        /// <summary>
        /// Retrieves all appointments from the database.
        /// </summary>
        /// <returns>A list of <see cref="Appointmentdto"/> representing all appointments.</returns>
        public async Task<List<Appointmentdto>> GetAllAsync()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(ToDto).ToList();
        }

        /// <summary>
        /// Retrieves an appointment by its unique identifier.
        /// </summary>
        /// <param name="id">The appointment ID.</param>
        /// <returns>
        /// The corresponding <see cref="Appointmentdto"/> if found; otherwise, <c>null</c>.
        /// </returns>
        public async Task<Appointmentdto?> GetByIdAsync(int id)
        {
            var entity = await _repo.GetByIdAsync(id);
            return entity == null ? null : ToDto(entity);
        }

        /// <summary>
        /// Retrieves all appointments associated with a specific patient.
        /// </summary>
        /// <param name="patientId">The unique identifier of the patient.</param>
        /// <returns>A list of <see cref="Appointmentdto"/> for the specified patient.</returns>
        public async Task<List<Appointmentdto>> GetByPatientIdAsync(int patientId)
        {
            var list = await _repo.GetAllAsync();
            return list.Where(a => a.Patientid == patientId).Select(ToDto).ToList();
        }

        /// <summary>
        /// Retrieves all appointments associated with a specific doctor.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>A list of <see cref="Appointmentdto"/> for the specified doctor.</returns>
        public async Task<List<Appointmentdto>> GetByDoctorIdAsync(int doctorId)
        {
            var list = await _repo.GetAllAsync();
            return list.Where(a => a.Doctorid == doctorId).Select(ToDto).ToList();
        }

        /// <summary>
        /// Updates an existing appointment after validating the doctor and patient references.
        /// </summary>
        /// <param name="dto">The appointment data transfer object containing updated details.</param>
        /// <exception cref="System.ArgumentException">Thrown when Doctor ID or Patient ID is invalid or missing.</exception>
        public async Task UpdateAsync(Appointmentdto dto)
        {
            ValidateAppointment(dto);

            var doctor = await _doctors.GetByIdAsync(dto.Doctorid.Value);
            if (doctor == null)
                throw new System.ArgumentException("Invalid Doctorid. Doctor does not exist.");

            var patient = await _patients.GetByIdAsync(dto.Patientid.Value);
            if (patient == null)
                throw new System.ArgumentException("Invalid Patientid. Patient does not exist.");

            var entity = ToEntity(dto);
            await _repo.UpdateAsync(entity);
        }

        /// <summary>
        /// Converts an <see cref="Appointment"/> entity to an <see cref="Appointmentdto"/>.
        /// </summary>
        /// <param name="a">The appointment entity.</param>
        /// <returns>An equivalent <see cref="Appointmentdto"/> object.</returns>
        private static Appointmentdto ToDto(Appointment a) => new Appointmentdto
        {
            Appointmentid = a.Appointmentid,
            Doctorid = a.Doctorid,
            Patientid = a.Patientid,
            AppointmentDate = a.AppointmentDate,
            StartTime = a.StartTime,
            EndTime = a.EndTime,
            Status = a.Status,
            Notes = a.Notes
        };

        /// <summary>
        /// Converts an <see cref="Appointmentdto"/> to an <see cref="Appointment"/> entity.
        /// </summary>
        /// <param name="a">The appointment DTO.</param>
        /// <returns>An equivalent <see cref="Appointment"/> entity object.</returns>
        private static Appointment ToEntity(Appointmentdto a) => new Appointment
        {
            Appointmentid = a.Appointmentid,
            Doctorid = a.Doctorid,
            Patientid = a.Patientid,
            AppointmentDate = a.AppointmentDate,
            StartTime = a.StartTime,
            EndTime = a.EndTime,
            Status = NormalizeStatus(string.IsNullOrEmpty(a.Status) ? "Pending" : a.Status),
            Notes = a.Notes
        };

        /// <summary>
        /// Validates the required fields of an appointment before database operations.
        /// </summary>
        /// <param name="dto">The appointment DTO to validate.</param>
        /// <exception cref="System.ArgumentException">Thrown if required fields are missing.</exception>
        private static void ValidateAppointment(Appointmentdto dto)
        {
            if (!dto.Doctorid.HasValue)
                throw new System.ArgumentException("Doctor ID is required.");
            if (!dto.Patientid.HasValue)
                throw new System.ArgumentException("Patient ID is required.");
            if (dto.AppointmentDate == default)
                throw new System.ArgumentException("Appointment date is required.");
        }

        /// <summary>
        /// Normalizes appointment status to maintain consistency across records.
        /// </summary>
        /// <param name="status">The input status string (case-insensitive).</param>
        /// <returns>A standardized status string (e.g., "Pending", "Confirmed", "Completed").</returns>
        private static string NormalizeStatus(string status)
        {
            if (string.IsNullOrEmpty(status)) return "Pending";

            return status.ToLower() switch
            {
                "pending" or "new" or "open" or "booked" or "scheduled" => "Pending",
                "confirmed" or "approved" => "Confirmed",
                "completed" or "done" or "finished" => "Completed",
                "cancelled" or "canceled" or "cancel" => "Cancelled",
                "no-show" or "no show" or "absent" => "No-Show",
                "in-progress" or "in progress" or "started" or "active" => "In-Progress",
                _ => "Pending"
            };
        }
    }
}
