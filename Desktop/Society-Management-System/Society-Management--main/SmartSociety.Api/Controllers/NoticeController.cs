using Microsoft.AspNetCore.Mvc;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Services;

namespace SmartSociety.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NoticeController : ControllerBase
    {
        private readonly INoticeService _service;
        public NoticeController(INoticeService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<NoticeDto>>> GetAll()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<NoticeDto>> GetById(long id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null) return NotFound();
            return Ok(item);
        }

        [HttpPost]
        public async Task<ActionResult<NoticeDto>> Create([FromBody] CreateNoticeDto dto, [FromQuery] bool isAdmin = false)
        {
            if (!isAdmin)
                return Forbid();
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var created = await _service.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<NoticeDto>> Update(long id, [FromBody] UpdateNoticeDto dto, [FromQuery] bool isAdmin = false)
        {
            if (!isAdmin)
                return Forbid();
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var updated = await _service.UpdateAsync(id, dto);
            if (updated == null) return NotFound();
            return Ok(updated);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id, [FromQuery] bool isAdmin = false)
        {
            if (!isAdmin)
                return Forbid();
            var deleted = await _service.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }
    }
} 