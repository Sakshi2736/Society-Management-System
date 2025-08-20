using Microsoft.EntityFrameworkCore;
using SmartSociety.Api.Data;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Models;

namespace SmartSociety.Api.Services
{
    public class UserService : IUserService
    {
        private readonly SocietyDbContext _context;
        public UserService(SocietyDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<UserDto>> GetAllAsync()
        {
            return await _context.Users
                .Select(u => new UserDto { Id = u.Id, Username = u.Username })
                .ToListAsync();
        }

        public async Task<UserDto?> GetByIdAsync(long id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return null;
            return new UserDto { Id = user.Id, Username = user.Username };
        }

        public async Task<UserDto> CreateAsync(CreateUserDto dto)
        {
            var user = new User { Username = dto.Username, Password = dto.Password };
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            return new UserDto { Id = user.Id, Username = user.Username };
        }

        public async Task<UserDto?> UpdateAsync(long id, UpdateUserDto dto)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return null;
            user.Username = dto.Username;
            if (!string.IsNullOrEmpty(dto.Password))
                user.Password = dto.Password;
            await _context.SaveChangesAsync();
            return new UserDto { Id = user.Id, Username = user.Username };
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return false;
            _context.Users.Remove(user);
            await _context.SaveChangesAsync();
            return true;
        }
    }
} 