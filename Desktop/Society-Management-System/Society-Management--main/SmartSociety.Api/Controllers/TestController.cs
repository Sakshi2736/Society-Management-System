using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartSociety.Api.Data;

namespace SmartSociety.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestController : ControllerBase
    {
        private readonly SocietyDbContext _dbContext;

        public TestController(SocietyDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet]
        public ActionResult<string> Get()
        {
            return Ok("API is running!");
        }

        [HttpGet("db")]
        public async Task<ActionResult<object>> TestDatabase()
        {
            try
            {
                var canConnect = await _dbContext.Database.CanConnectAsync();
                var isCreated = await _dbContext.Database.EnsureCreatedAsync();
                
                return Ok(new
                {
                    message = "Database test completed",
                    canConnect = canConnect,
                    databaseCreated = isCreated,
                    timestamp = DateTime.UtcNow
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Database test failed",
                    error = ex.Message,
                    timestamp = DateTime.UtcNow
                });
            }
        }

        [HttpPost("echo")]
        public ActionResult<object> Echo([FromBody] object data)
        {
            return Ok(new
            {
                message = "Echo endpoint working",
                receivedData = data,
                timestamp = DateTime.UtcNow
            });
        }
    }
} 