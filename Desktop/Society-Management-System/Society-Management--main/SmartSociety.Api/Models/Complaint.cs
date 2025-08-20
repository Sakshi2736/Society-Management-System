using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SmartSociety.Api.Models
{
    public class Complaint
    {
        [Key]
        public long Id { get; set; }

        [Required]
        public string Category { get; set; } = string.Empty;

        [Required]
        public string Description { get; set; } = string.Empty;

        [Required]
        public DateTime Date { get; set; }

        // User association
        public long UserId { get; set; }
        
        [ForeignKey("UserId")]
        public virtual User? User { get; set; }

        // Status tracking
        public string Status { get; set; } = "pending";
    }
} 