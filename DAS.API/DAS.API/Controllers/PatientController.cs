// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : API - Controller
// File         : PatientController.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : API controller responsible for handling patient-related requests,
//                including CRUD operations and patient data management.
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
    /// Handles all API requests related to patient management.
    /// </summary>
    /// <remarks>
    /// This controller serves as a bridge between the client and the <see cref="IPatientService"/> layer.
    /// It provides endpoints to create, read, update, and delete patient records.
    /// </remarks>
    [Route("api/[controller]")]
    [ApiController]
    public class PatientController : ControllerBase
    {
        private readonly IPatientService _service;

        /// <summary>
        /// Initializes a new instance of the <see cref="PatientController"/> class.
        /// </summary>
        /// <param name="service">The patient service for handling business logic operations.</param>
        public PatientController(IPatientService service)
        {
            _service = service;
        }

        /// <summary>
        /// Retrieves all patients.
        /// </summary>
        /// <returns>A list of <see cref="Patientdto"/> objects.</returns>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<Patientdto>>> GetAll()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        /// <summary>
        /// Retrieves a specific patient by ID.
        /// </summary>
        /// <param name="id">The unique identifier of the patient.</param>
        /// <returns>The patient details if found; otherwise, a 404 Not Found response.</returns>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<Patientdto>> GetById(int id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null)
                return NotFound();

            return Ok(item);
        }

        /// <summary>
        /// Creates a new patient record.
        /// </summary>
        /// <param name="dto">The <see cref="Patientdto"/> object containing patient details.</param>
        /// <returns>The newly created patient record.</returns>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<ActionResult<Patientdto>> Create([FromBody] Patientdto dto)
        {
            var created = await _service.AddAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Patientid }, created);
        }

        /// <summary>
        /// Updates an existing patient record.
        /// </summary>
        /// <param name="id">The unique identifier of the patient.</param>
        /// <param name="dto">The updated <see cref="Patientdto"/> object.</param>
        /// <returns>No content if successful; otherwise, an appropriate error response.</returns>
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Update(int id, [FromBody] Patientdto dto)
        {
            if (id != dto.Patientid)
                return BadRequest("Patient ID mismatch between URL and payload.");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null)
                return NotFound();

            await _service.UpdateAsync(dto);
            return NoContent();
        }

        /// <summary>
        /// Deletes a patient record by ID.
        /// </summary>
        /// <param name="id">The unique identifier of the patient.</param>
        /// <returns>No content if successful; otherwise, a 404 Not Found response.</returns>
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
