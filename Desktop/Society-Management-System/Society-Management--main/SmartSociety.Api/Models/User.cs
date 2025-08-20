using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.Models
{
    public class User
    {
        [Key]
        public long Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Username { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;

        public string Role { get; set; } = "user";

        // Navigation properties
        public virtual ICollection<Complaint> Complaints { get; set; } = new List<Complaint>();
    }
} 