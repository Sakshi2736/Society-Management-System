using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.DTO
{
    public class UpdateUserDto
    {
        [Required]
        [MaxLength(100)]
        public string Username { get; set; } = string.Empty;

        [MinLength(6)]
        public string? Password { get; set; }
    }
} 