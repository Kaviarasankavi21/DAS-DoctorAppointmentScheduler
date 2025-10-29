// ====================================================================================================
// Project      : Doctor Appointment Scheduler (DAS)
// Layer        : API - Controller
// File         : DoctorController.cs
// Created By   : Kaviarasan K (Developer, Bosco Soft Tech)
// Created On   : 14-Oct-2025
// Modified By  : Kaviarasan K (Developer, Bosco Soft Tech)
// Modified On  : 28-Oct-2025
// Description  : API controller responsible for handling CRUD operations related to Doctor entities,
//                providing endpoints to manage doctor information within the system.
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
    /// Handles all API requests related to doctor management.
    /// </summary>
    /// <remarks>
    /// This controller communicates with the <see cref="IDoctorService"/> to perform 
    /// Create, Read, Update, and Delete (CRUD) operations for doctor records.
    /// </remarks>
    [Route("api/[controller]")]
    [ApiController]
    public class DoctorController : ControllerBase
    {
        private readonly IDoctorService _service;

        /// <summary>
        /// Initializes a new instance of the <see cref="DoctorController"/> class.
        /// </summary>
        /// <param name="service">The service responsible for doctor-related operations.</param>
        public DoctorController(IDoctorService service)
        {
            _service = service;
        }

        /// <summary>
        /// Retrieves all doctors.
        /// </summary>
        /// <returns>A list of all <see cref="Doctordto"/> objects.</returns>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<Doctordto>>> GetAll()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        /// <summary>
        /// Retrieves a doctor by ID.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor.</param>
        /// <returns>The doctor details if found; otherwise, 404 Not Found.</returns>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<Doctordto>> GetById(int id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null)
                return NotFound();

            return Ok(item);
        }

        /// <summary>
        /// Creates a new doctor record.
        /// </summary>
        /// <param name="dto">The <see cref="Doctordto"/> object containing doctor details.</param>
        /// <returns>The newly created doctor record.</returns>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<ActionResult<Doctordto>> Create([FromBody] Doctordto dto)
        {
            var created = await _service.AddAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Doctorid }, created);
        }

        /// <summary>
        /// Updates an existing doctor record.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor to update.</param>
        /// <param name="dto">The updated doctor details.</param>
        /// <returns>No content if successful; otherwise, appropriate error response.</returns>
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Update(int id, [FromBody] Doctordto dto)
        {
            if (id != dto.Doctorid)
                return BadRequest("Doctor ID mismatch between URL and payload.");

            var existing = await _service.GetByIdAsync(id);
            if (existing == null)
                return NotFound();

            await _service.UpdateAsync(dto);
            return NoContent();
        }

        /// <summary>
        /// Deletes a doctor record by ID.
        /// </summary>
        /// <param name="id">The unique identifier of the doctor.</param>
        /// <returns>No content if successful; otherwise, 404 Not Found.</returns>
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
