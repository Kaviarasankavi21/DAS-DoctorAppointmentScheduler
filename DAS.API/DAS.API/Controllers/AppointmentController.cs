// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : API - Controller
// File         : AppointmentController.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Provides API endpoints for managing doctor appointments, 
//                supporting CRUD operations and doctor/patient-based appointment retrieval.
// ====================================================================================================

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using DAS.Service.Interfaces;
using DAS.Application.DTO;

namespace DAS.API.Controllers
{
    /// <summary>
    /// Handles HTTP requests related to appointment management.
    /// </summary>
    [Route("api/[controller]")]
    [ApiController]
    public class AppointmentController : ControllerBase
    {
        private readonly IAppointmentService _service;

        /// <summary>
        /// Initializes a new instance of the <see cref="AppointmentController"/> class.
        /// </summary>
        /// <param name="service">The appointment service responsible for business logic operations.</param>
        public AppointmentController(IAppointmentService service)
        {
            _service = service;
        }

        /// <summary>
        /// Retrieves all appointment records.
        /// </summary>
        /// <returns>A list of all appointments.</returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Appointmentdto>>> GetAll()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        /// <summary>
        /// Retrieves a specific appointment by its ID.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment.</param>
        /// <returns>The appointment details if found; otherwise, NotFound.</returns>
        [HttpGet("{id:int}")]
        public async Task<ActionResult<Appointmentdto>> GetById(int id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null) return NotFound();
            return Ok(item);
        }

        /// <summary>
        /// Retrieves appointments based on the specified patient ID.
        /// </summary>
        /// <param name="patientId">The unique identifier of the patient.</param>
        /// <returns>A list of appointments associated with the given patient.</returns>
        [HttpGet("patient/{patientId:int}")]
        public async Task<ActionResult<IEnumerable<Appointmentdto>>> GetByPatientId(int patientId)
        {
            try
            {
                var appointments = await _service.GetByPatientIdAsync(patientId);
                return Ok(appointments);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        /// <summary>
        /// Retrieves appointments based on the specified doctor ID.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>A list of appointments associated with the given doctor.</returns>
        [HttpGet("doctor/{doctorId:int}")]
        public async Task<ActionResult<IEnumerable<Appointmentdto>>> GetByDoctorId(int doctorId)
        {
            try
            {
                var appointments = await _service.GetByDoctorIdAsync(doctorId);
                return Ok(appointments);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        /// <summary>
        /// Creates a new appointment record.
        /// </summary>
        /// <param name="dto">The appointment data transfer object.</param>
        /// <returns>The created appointment along with its assigned ID.</returns>
        [HttpPost]
        public async Task<ActionResult<Appointmentdto>> Create([FromBody] Appointmentdto dto)
        {
            try
            {
                var created = await _service.AddAsync(dto);
                return CreatedAtAction(nameof(GetById), new { id = created.Appointmentid }, created);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        /// <summary>
        /// Updates an existing appointment record.
        /// </summary>
        /// <param name="id">The appointment ID to update.</param>
        /// <param name="dto">The updated appointment data.</param>
        /// <returns>No content if successful; otherwise, BadRequest or NotFound.</returns>
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Appointmentdto dto)
        {
            if (id != dto.Appointmentid) return BadRequest("ID mismatch");
            var existing = await _service.GetByIdAsync(id);
            if (existing == null) return NotFound();
            try
            {
                await _service.UpdateAsync(dto);
                return NoContent();
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        /// <summary>
        /// Deletes an appointment by ID.
        /// </summary>
        /// <param name="id">The unique identifier of the appointment to delete.</param>
        /// <returns>No content if deletion is successful; otherwise, NotFound.</returns>
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var existing = await _service.GetByIdAsync(id);
            if (existing == null) return NotFound();
            await _service.DeleteAsync(id);
            return NoContent();
        }
    }
}
