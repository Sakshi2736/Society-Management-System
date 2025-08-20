using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Services;

namespace SmartSociety.Api.Controllers
{
    [ApiController]
    [Route("api/admin")]
    public class AdminController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly IComplaintService _complaintService;

        public AdminController(IAuthService authService, IComplaintService complaintService)
        {
            _authService = authService;
            _complaintService = complaintService;
        }

        [HttpPost("login")]
        public async Task<ActionResult<AuthResponseDto>> AdminLogin([FromBody] LoginDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var result = await _authService.AdminLoginAsync(dto);
            if (result == null) return Unauthorized("Invalid admin credentials");
            return Ok(result);
        }

        [HttpGet("complaints")]
        public async Task<ActionResult<IEnumerable<ComplaintDto>>> GetAdminComplaints()
        {
            var complaints = await _complaintService.GetAllAsync();
            return Ok(complaints);
        }
    }
} 