using Microsoft.EntityFrameworkCore;
using SmartSociety.Api.Data;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using SmartSociety.Api.Middleware;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure EF Core with MySQL
builder.Services.AddDbContext<SocietyDbContext>(options =>
    options.UseMySql("Server=localhost;Database=cdac;User=root;Password=cdac;", 
        ServerVersion.AutoDetect("Server=localhost;Database=cdac;User=root;Password=cdac;")));

// Enable CORS for React frontend (Vite)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact",
        policy => policy
            .WithOrigins(
                "http://localhost:5173",
                "https://localhost:5173"
            )
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials()
            .SetIsOriginAllowedToAllowWildcardSubdomains());
});

builder.Services.AddAuthorization();

builder.Services.AddScoped<SmartSociety.Api.Services.IUserService, SmartSociety.Api.Services.UserService>();
builder.Services.AddScoped<SmartSociety.Api.Services.IAuthService, SmartSociety.Api.Services.AuthService>();
builder.Services.AddScoped<SmartSociety.Api.Services.IMaintenancePaymentService, SmartSociety.Api.Services.MaintenancePaymentService>();
builder.Services.AddScoped<SmartSociety.Api.Services.IComplaintService, SmartSociety.Api.Services.ComplaintService>();
builder.Services.AddScoped<SmartSociety.Api.Services.INoticeService, SmartSociety.Api.Services.NoticeService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Global exception handler - must be first in the pipeline
app.UseMiddleware<GlobalExceptionHandler>();

// CORS must be called before UseHttpsRedirection and UseAuthentication
app.UseCors("AllowReact");

// app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
