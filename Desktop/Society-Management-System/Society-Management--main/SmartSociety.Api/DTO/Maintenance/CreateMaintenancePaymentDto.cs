using System.ComponentModel.DataAnnotations;

namespace SmartSociety.Api.DTO
{
    public class CreateMaintenancePaymentDto
    {
        [Required]
        public long FlatId { get; set; }

        [Required]
        public decimal Amount { get; set; }

        [Required]
        public DateTime PaymentDate { get; set; }

        [Required]
        public string Status { get; set; } = string.Empty;

        public long? UserId { get; set; } // Optional, for admin assignment
    }
} 