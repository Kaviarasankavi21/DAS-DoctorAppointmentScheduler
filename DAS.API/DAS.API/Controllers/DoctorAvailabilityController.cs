// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : API - Controller
// File         : DoctorAvailabilityController.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : API controller responsible for handling CRUD operations related to Doctor Availability,
//                providing endpoints to manage each doctor’s available slots in the system.
// ====================================================================================================

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using DAS.Service.Interfaces;
using DAS.Application.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.API.Controllers
{
    /// <summary>
    /// Handles API operations related to doctor availability management.
    /// </summary>
    /// <remarks>
    /// This controller interacts with the <see cref="IDoctorAvailabilityService"/> to manage 
    /// doctor working schedules and availability slots for patient appointments.
    /// </remarks>
    [Route("api/[controller]")]
    [ApiController]
    public class DoctorAvailabilityController : ControllerBase
    {
        private readonly IDoctorAvailabilityService _service;

        /// <summary>
        /// Initializes a new instance of the <see cref="DoctorAvailabilityController"/> class.
        /// </summary>
        /// <param name="service">The service layer dependency for doctor availability operations.</param>
        public DoctorAvailabilityController(IDoctorAvailabilityService service)
        {
            _service = service;
        }

        /// <summary>
        /// Retrieves all doctor availability records.
        /// </summary>
        /// <returns>A list of all <see cref="DoctorAvailabilitydto"/> entries.</returns>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<DoctorAvailabilitydto>>> GetAll()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        /// <summary>
        /// Retrieves all availability records for a specific doctor.
        /// </summary>
        /// <param name="doctorId">The unique identifier of the doctor.</param>
        /// <returns>A list of availability records for the specified doctor.</returns>
        [HttpGet("by-doctor/{doctorId:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<DoctorAvailabilitydto>>> GetByDoctor(int doctorId)
        {
            var items = await _service.GetByDoctorIdAsync(doctorId);
            return Ok(items);
        }

        /// <summary>
        /// Retrieves an availability record by its ID.
        /// </summary>
        /// <param name="id">The unique identifier of the availability record.</param>
        /// <returns>The requested <see cref="DoctorAvailabilitydto"/> record if found.</returns>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<DoctorAvailabilitydto>> GetById(int id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null)
                return NotFound();

            return Ok(item);
        }

        /// <summary>
        /// Creates a new doctor availability record.
        /// </summary>
        /// <param name="dto">The availability details to be created.</param>
        /// <returns>The newly created <see cref="DoctorAvailabilitydto"/> record.</returns>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<ActionResult<DoctorAvailabilitydto>> Create([FromBody] DoctorAvailabilitydto dto)
        {
            var created = await _service.AddAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Availabilityid }, created);
        }

        /// <summary>
        /// Updates an existing doctor availability record.
        /// </summary>
        /// <param name="id">The ID of the availability record to update.</param>
        /// <param name="dto">The updated availability details.</param>
        /// <returns>No content if update is successful; otherwise, appropriate error response.</returns>
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Update(int id, [FromBody] DoctorAvailabilitydto dto)
        {
            if (id != dto.Availabilityid)
                return BadRequest("Availability ID mismatch between URL and payload.");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null)
                return NotFound();

            await _service.UpdateAsync(dto);
            return NoContent();
        }

        /// <summary>
        /// Deletes a doctor availability record by ID.
        /// </summary>
        /// <param name="id">The unique identifier of the availability record.</param>
        /// <returns>No content if deletion is successful; otherwise, 404 Not Found.</returns>
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(int id)
        {
            var existing = await _service.GetByIdAsync(id);
            if (existing == null)
                return NotFound();

            await _service.DeleteAsync(id);
            return NoContent();
        }
    }
}
