using Microsoft.AspNetCore.Mvc;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Services;

namespace SmartSociety.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MaintenancePaymentController : ControllerBase
    {
        private readonly IMaintenancePaymentService _service;
        public MaintenancePaymentController(IMaintenancePaymentService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<MaintenancePaymentDto>>> GetAll()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<MaintenancePaymentDto>> GetById(long id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null) return NotFound();
            return Ok(item);
        }

        [HttpPost]
        public async Task<ActionResult<MaintenancePaymentDto>> Create([FromBody] CreateMaintenancePaymentDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var created = await _service.CreateAsync(dto);
            if (created == null) return BadRequest("Could not create maintenance payment");
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<MaintenancePaymentDto>> Update(long id, [FromBody] UpdateMaintenancePaymentDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var updated = await _service.UpdateAsync(id, dto);
            if (updated == null) return NotFound();
            return Ok(updated);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            var deleted = await _service.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }
    }
} 