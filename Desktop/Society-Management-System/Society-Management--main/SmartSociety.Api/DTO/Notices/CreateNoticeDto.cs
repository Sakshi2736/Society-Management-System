using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.DTO
{
    public class CreateNoticeDto
    {
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Content { get; set; } = string.Empty;

        [Required]
        public DateTime Date { get; set; }
    }
} 