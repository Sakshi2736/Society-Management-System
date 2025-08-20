using Microsoft.EntityFrameworkCore;
using SmartSociety.Api.Models;

namespace SmartSociety.Api.Data
{
    public static class DbSeeder
    {
        public static void Seed(ModelBuilder modelBuilder)
        {
            // Seed Admin first
            modelBuilder.Entity<Admin>().HasData(new Admin
            {
                Id = 1,
                Username = "admin",
                Password = "admin123" // In production, use hashed passwords!
            });

            // Seed Users second (before any dependent entities)
            modelBuilder.Entity<User>().HasData(
                new User { Id = 1, Username = "john", Password = "john123" },
                new User { Id = 2, Username = "jane", Password = "jane123" }
            );

            // Seed MaintenancePayments (without FlatId)
            modelBuilder.Entity<MaintenancePayment>().HasData(
                new MaintenancePayment { Id = 1, Amount = 1500, PaymentDate = DateTime.Now.AddMonths(-1), Status = "Paid" },
                new MaintenancePayment { Id = 2, Amount = 1500, PaymentDate = DateTime.Now, Status = "Pending" }
            );

            // Seed Complaints last (depends on Users)
            modelBuilder.Entity<Complaint>().HasData(
                new Complaint { Id = 1, Category = "Plumbing", Description = "Leaky faucet in kitchen.", Date = DateTime.Now.AddDays(-5), UserId = 1, Status = "pending" },
                new Complaint { Id = 2, Category = "Security", Description = "Gate not working.", Date = DateTime.Now.AddDays(-2), UserId = 2, Status = "pending" }
            );

            // Seed Notices (no dependencies)
            modelBuilder.Entity<Notice>().HasData(
                new Notice { Id = 1, Title = "Water Supply Interruption", Content = "Water supply will be off from 10am to 2pm tomorrow.", Date = DateTime.Now },
                new Notice { Id = 2, Title = "Maintenance Due", Content = "Please pay your maintenance by the 10th.", Date = DateTime.Now }
            );
        }
    }
} 