namespace SmartSociety.Api.DTO
{
    public class MaintenancePaymentDto
    {
        public long Id { get; set; }
        public long FlatId { get; set; }
        public decimal Amount { get; set; }
        public DateTime PaymentDate { get; set; }
        public string Status { get; set; } = string.Empty;
    }
} 