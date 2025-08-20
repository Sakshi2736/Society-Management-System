using System.Net;
using System.Text.Json;
using SmartSociety.Api.DTO;
using Microsoft.EntityFrameworkCore;

namespace SmartSociety.Api.Middleware
{
    public class GlobalExceptionHandler
    {
        private readonly RequestDelegate _next;

        public GlobalExceptionHandler(RequestDelegate next)
        {
            _next = next;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                await HandleExceptionAsync(context, ex);
            }
        }

        private async Task HandleExceptionAsync(HttpContext context, Exception exception)
        {
            context.Response.ContentType = "application/json";
            
            var errorResponse = exception switch
            {
                ArgumentException => new ErrorResponseDto(exception.Message, 400),
                UnauthorizedAccessException => new ErrorResponseDto("Unauthorized access", 401),
                DbUpdateConcurrencyException => new ErrorResponseDto("Database concurrency error: The data has been modified by another user", 409),
                DbUpdateException => new ErrorResponseDto("Database update error: " + exception.InnerException?.Message ?? exception.Message, 500),
                InvalidOperationException when exception.Message.Contains("database") => 
                    new ErrorResponseDto("Database operation failed: " + exception.Message, 500),
                _ => new ErrorResponseDto("An unexpected error occurred. Please try again later.", 500)
            };

            context.Response.StatusCode = errorResponse.StatusCode;

            var jsonResponse = JsonSerializer.Serialize(errorResponse, new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            });

            await context.Response.WriteAsync(jsonResponse);
        }
    }
} 