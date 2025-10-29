// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : API - Controller
// File         : AppointmentHistoryController.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : Controller for managing appointment history records, allowing CRUD operations and
//                filtering by doctor or patient. Provides endpoints for retrieving, creating,
//                updating, and deleting appointment history data.
// ====================================================================================================

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using DAS.Service.Interfaces;
using DAS.Application.DTO;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DAS.API.Controllers
{
    /// <summary>
    /// Manages CRUD operations and filters for appointment history records.
    /// </summary>
    [Route("api/[controller]")]
    [ApiController]
    public class AppointmentHistoryController : ControllerBase
    {
        private readonly IAppointmentHistoryService _service;

        /// <summary>
        /// Initializes a new instance of the <see cref="AppointmentHistoryController"/> class.
        /// </summary>
        /// <param name="service">Service used for appointment history operations.</param>
        public AppointmentHistoryController(IAppointmentHistoryService service)
        {
            _service = service;
        }

        /// <summary>
        /// Retrieves all appointment history records.
        /// </summary>
        /// <returns>List of all appointment histories.</returns>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<AppointmentHistorydto>>> GetAll()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        /// <summary>
        /// Retrieves a specific appointment history by ID.
        /// </summary>
        /// <param name="id">The appointment history ID.</param>
        /// <returns>Appointment history record if found.</returns>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<AppointmentHistorydto>> GetById(int id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null)
                return NotFound(new { message = $"Appointment history with ID {id} not found." });
            return Ok(item);
        }

        /// <summary>
        /// Retrieves appointment history entries associated with a specific doctor.
        /// </summary>
        /// <param name="doctorId">Doctor ID.</param>
        /// <returns>List of appointment history records for the specified doctor.</returns>
        [HttpGet("doctor/{doctorId:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<ActionResult<IEnumerable<AppointmentHistorydto>>> GetByDoctorId(int doctorId)
        {
            try
            {
                var history = await _service.GetByDoctorIdAsync(doctorId);
                return Ok(history);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error.", detail = ex.Message });
            }
        }

        /// <summary>
        /// Retrieves appointment history entries associated with a specific patient.
        /// </summary>
        /// <param name="patientId">Patient ID.</param>
        /// <returns>List of appointment history records for the specified patient.</returns>
        [HttpGet("patient/{patientId:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<ActionResult<IEnumerable<AppointmentHistorydto>>> GetByPatientId(int patientId)
        {
            try
            {
                var history = await _service.GetByPatientIdAsync(patientId);
                return Ok(history);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error.", detail = ex.Message });
            }
        }

        /// <summary>
        /// Creates a new appointment history record.
        /// </summary>
        /// <param name="dto">Appointment history data to create.</param>
        /// <returns>The created appointment history record.</returns>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<AppointmentHistorydto>> Create([FromBody] AppointmentHistorydto dto)
        {
            var created = await _service.AddAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Historyid }, created);
        }

        /// <summary>
        /// Updates an existing appointment history record.
        /// </summary>
        /// <param name="id">The ID of the record to update.</param>
        /// <param name="dto">Updated appointment history data.</param>
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Update(int id, [FromBody] AppointmentHistorydto dto)
        {
            if (id != dto.Historyid)
                return BadRequest(new { message = "ID mismatch between route and body." });

            var existing = await _service.GetByIdAsync(id);
            if (existing == null)
                return NotFound(new { message = $"Appointment history with ID {id} not found." });

            await _service.UpdateAsync(dto);
            return NoContent();
        }

        /// <summary>
        /// Deletes a specific appointment history record.
        /// </summary>
        /// <param name="id">The ID of the record to delete.</param>
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(int id)
        {
            var existing = await _service.GetByIdAsync(id);
            if (existing == null)
                return NotFound(new { message = $"Appointment history with ID {id} not found." });

            await _service.DeleteAsync(id);
            return NoContent();
        }
    }
}
