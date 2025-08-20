using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.DTO
{
    public class UpdateComplaintDto
    {
        [Required]
        public string Category { get; set; } = string.Empty;

        [Required]
        public string Description { get; set; } = string.Empty;

        [Required]
        public DateTime Date { get; set; }
    }
} 