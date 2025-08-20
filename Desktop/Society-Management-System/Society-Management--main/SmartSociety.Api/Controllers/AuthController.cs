using Microsoft.AspNetCore.Mvc;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Services;
using SmartSociety.Api.Data;
using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace SmartSociety.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly SocietyDbContext _dbContext;

        public AuthController(IAuthService authService, SocietyDbContext dbContext)
        {
            _authService = authService ?? throw new ArgumentNullException(nameof(authService));
            _dbContext = dbContext;
        }

        [HttpPost("register")]
        public async Task<ActionResult<AuthResponseDto>> Register([FromBody] CreateUserDto? dto)
        {
            if (dto == null) return BadRequest("Input is required");
            if (!ModelState.IsValid)
            {
                var validationErrors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();
                return BadRequest(new ErrorResponseDto("Validation failed", validationErrors, 400));
            }
            try
            {
                await _dbContext.Database.CanConnectAsync();
            }
            catch
            {
                return StatusCode(500, new ErrorResponseDto("Database connection error. Please try again later.", 500));
            }
            var result = await _authService.RegisterAsync(dto);
            if (result == null)
            {
                return BadRequest(new ErrorResponseDto("Username already exists or invalid input", 400));
            }
            return Ok(result);
        }

        [HttpPost("login")]
        public async Task<ActionResult<AuthResponseDto>> Login([FromBody] LoginDto? dto)
        {
            if (dto == null) return BadRequest("Input is required");
            if (!ModelState.IsValid)
            {
                var validationErrors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();
                return BadRequest(new ErrorResponseDto("Validation failed", validationErrors, 400));
            }
            try
            {
                await _dbContext.Database.CanConnectAsync();
            }
            catch
            {
                return StatusCode(500, new ErrorResponseDto("Database connection error. Please try again later.", 500));
            }
            var result = await _authService.LoginAsync(dto);
            if (result == null)
            {
                return Unauthorized(new ErrorResponseDto("Invalid username or password", 401));
            }
            return Ok(result);
        }
    }
} 