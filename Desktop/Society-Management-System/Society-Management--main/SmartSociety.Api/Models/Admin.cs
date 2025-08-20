using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.Models
{
    public class Admin
    {
        [Key]
        public long Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Username { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;

        public string Role { get; set; } = "admin";
    }
} 