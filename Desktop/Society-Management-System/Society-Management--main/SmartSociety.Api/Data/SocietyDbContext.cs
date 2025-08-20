using Microsoft.EntityFrameworkCore;
using SmartSociety.Api.Models;

namespace SmartSociety.Api.Data
{
    public class SocietyDbContext : DbContext
    {
        public SocietyDbContext(DbContextOptions<SocietyDbContext> options) : base(options) { }

        public DbSet<Admin> Admins { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<MaintenancePayment> MaintenancePayments { get; set; }
        public DbSet<Complaint> Complaints { get; set; }
        public DbSet<Notice> Notices { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            // Seed data
            DbSeeder.Seed(modelBuilder);
        }
    }
} 