using SmartSociety.Api.DTO;

namespace SmartSociety.Api.Services
{
    public interface IAuthService
    {
        Task<AuthResponseDto?> LoginAsync(LoginDto dto);
        Task<AuthResponseDto?> RegisterAsync(CreateUserDto dto);
        Task<AuthResponseDto?> AdminLoginAsync(LoginDto dto);
    }
} 