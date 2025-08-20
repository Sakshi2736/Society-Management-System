using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.DTO
{
    public class UpdateMaintenancePaymentDto
    {
        [Required]
        public long FlatId { get; set; }

        [Required]
        public decimal Amount { get; set; }

        [Required]
        public DateTime PaymentDate { get; set; }

        [Required]
        public string Status { get; set; } = string.Empty;
    }
} 