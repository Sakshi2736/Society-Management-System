using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SmartSociety.Api.Models
{
    public class MaintenancePayment
    {
        [Key]
        public long Id { get; set; }

        [Required]
        public decimal Amount { get; set; }

        [Required]
        public DateTime PaymentDate { get; set; }

        [Required]
        public string Status { get; set; } = string.Empty; // e.g., Paid, Pending
    }
} 