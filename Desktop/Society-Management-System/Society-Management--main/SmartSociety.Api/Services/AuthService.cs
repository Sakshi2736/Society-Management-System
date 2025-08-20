using Microsoft.IdentityModel.Tokens;
using SmartSociety.Api.Data;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.EntityFrameworkCore;

namespace SmartSociety.Api.Services
{
    public class AuthService : IAuthService
    {
        private readonly SocietyDbContext _context;
        private readonly IConfiguration _config;
        
        public AuthService(SocietyDbContext context, IConfiguration config)
        {
            _context = context ?? throw new ArgumentNullException(nameof(context));
            _config = config ?? throw new ArgumentNullException(nameof(config));
        }

        public async Task<AuthResponseDto?> RegisterAsync(CreateUserDto dto)
        {
            if (dto == null || string.IsNullOrWhiteSpace(dto.Username) || string.IsNullOrWhiteSpace(dto.Password))
                {
                return null;
                }
                await _context.Database.EnsureCreatedAsync();
                var existingUser = await _context.Users.FirstOrDefaultAsync(u => u.Username == dto.Username);
                if (existingUser != null)
                {
                    return null;
                }
                var user = new User
                {
                    Username = dto.Username.Trim(),
                    Password = dto.Password
                };
                _context.Users.Add(user);
                await _context.SaveChangesAsync();
                var result = new AuthResponseDto
                {
                    User = new UserDto { Id = user.Id, Username = user.Username, Role = user.Role }
                };
                return result;
        }

        public async Task<AuthResponseDto?> LoginAsync(LoginDto dto)
        {
            if (dto == null || string.IsNullOrWhiteSpace(dto.Username) || string.IsNullOrWhiteSpace(dto.Password))
                {
                return null;
                }
                await _context.Database.EnsureCreatedAsync();
                var user = await _context.Users.FirstOrDefaultAsync(u => u.Username == dto.Username && u.Password == dto.Password);
                if (user == null)
                {
                    return null;
                }
                var result = new AuthResponseDto
                {
                    User = new UserDto { Id = user.Id, Username = user.Username, Role = user.Role }
                };
                return result;
        }

        public async Task<AuthResponseDto?> AdminLoginAsync(LoginDto dto)
        {
            if (dto == null || string.IsNullOrWhiteSpace(dto.Username) || string.IsNullOrWhiteSpace(dto.Password))
                {
                return null;
                }
                await _context.Database.EnsureCreatedAsync();
                var admin = await _context.Admins.FirstOrDefaultAsync(a => a.Username == dto.Username && a.Password == dto.Password);
                if (admin == null)
                {
                    return null;
                }
                var result = new AuthResponseDto
                {
                    User = new UserDto { Id = admin.Id, Username = admin.Username, Role = admin.Role }
                };
                return result;
        }
    }
} 