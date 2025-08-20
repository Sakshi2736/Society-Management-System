using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Services;
using SmartSociety.Api.Data;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;

namespace SmartSociety.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ComplaintController : ControllerBase
    {
        private readonly IComplaintService _service;
        private readonly SocietyDbContext _context;

        public ComplaintController(IComplaintService service, SocietyDbContext context)
        {
            _service = service;
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ComplaintDto>>> GetAll() => Ok(await _service.GetAllAsync());

        [HttpGet("my")]
        public async Task<ActionResult<IEnumerable<ComplaintDto>>> GetMyComplaints() => Ok(await _service.GetAllAsync());

        [HttpGet("{id}")]
        public async Task<ActionResult<ComplaintDto>> GetById(long id)
            {
                var item = await _service.GetByIdAsync(id);
            return item == null ? NotFound() : Ok(item);
        }

        [HttpPost]
        public async Task<ActionResult<ComplaintDto>> Create([FromBody] CreateComplaintDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            
            long userId = 1;
            var created = await _service.CreateAsync(dto, userId);
            if (created == null) return BadRequest("Could not create complaint");
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<ComplaintDto>> Update(long id, [FromBody] UpdateComplaintDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
                var updated = await _service.UpdateAsync(id, dto);
            return updated == null ? NotFound() : Ok(updated);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
            {
                var deleted = await _service.DeleteAsync(id);
            return !deleted ? NotFound() : NoContent();
        }
    }
} 