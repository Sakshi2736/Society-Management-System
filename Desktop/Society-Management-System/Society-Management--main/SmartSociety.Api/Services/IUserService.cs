using SmartSociety.Api.DTO;
using SmartSociety.Api.Models;

namespace SmartSociety.Api.Services
{
    public interface IUserService
    {
        Task<IEnumerable<UserDto>> GetAllAsync();
        Task<UserDto?> GetByIdAsync(long id);
        Task<UserDto> CreateAsync(CreateUserDto dto);
        Task<UserDto?> UpdateAsync(long id, UpdateUserDto dto);
        Task<bool> DeleteAsync(long id);
    }
} 