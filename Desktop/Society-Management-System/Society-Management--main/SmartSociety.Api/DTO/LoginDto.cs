using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.DTO
{
    public class LoginDto
    {
        [Required(ErrorMessage = "Username is required")]
        [StringLength(100, ErrorMessage = "Username cannot exceed 100 characters")]
        [RegularExpression(@"^[a-zA-Z]{3,20}$", ErrorMessage = "Username must be alphabetic and 3-20 characters.")]
        public string Username { get; set; } = string.Empty;

        [Required(ErrorMessage = "Password is required")]
        [StringLength(100, ErrorMessage = "Password cannot exceed 100 characters")]
        [RegularExpression(@"^(?=.*\d).{8,}$", ErrorMessage = "Password must be at least 8 characters and contain a number.")]
        public string Password { get; set; } = string.Empty;
    }
} 