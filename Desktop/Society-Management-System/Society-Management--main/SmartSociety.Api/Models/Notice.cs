using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.Models
{
    public class Notice
    {
        [Key]
        public long Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Content { get; set; } = string.Empty;

        [Required]
        public DateTime Date { get; set; }
    }
} 