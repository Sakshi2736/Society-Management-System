namespace SmartSociety.Api.DTO
{
    public class ComplaintDto
    {
        public long Id { get; set; }
        public string Category { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime Date { get; set; }
        public string Status { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public long UserId { get; set; }
    }
}