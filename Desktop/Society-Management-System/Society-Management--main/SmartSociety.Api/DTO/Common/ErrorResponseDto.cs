namespace SmartSociety.Api.DTO
{
    public class ErrorResponseDto
    {
        public string Message { get; set; } = string.Empty;
        public string? Details { get; set; }
        public int StatusCode { get; set; }
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
        public List<string>? ValidationErrors { get; set; }

        public ErrorResponseDto(string message, int statusCode = 400)
        {
            Message = message;
            StatusCode = statusCode;
        }

        public ErrorResponseDto(string message, List<string> validationErrors, int statusCode = 400)
        {
            Message = message;
            ValidationErrors = validationErrors;
            StatusCode = statusCode;
        }
    }
} 