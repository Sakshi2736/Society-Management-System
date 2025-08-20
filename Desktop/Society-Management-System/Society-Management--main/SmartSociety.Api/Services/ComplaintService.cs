using Microsoft.EntityFrameworkCore;
using SmartSociety.Api.Data;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Models;

namespace SmartSociety.Api.Services
{
    public class ComplaintService : IComplaintService
    {
        private readonly SocietyDbContext _context;

        public ComplaintService(SocietyDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ComplaintDto>> GetAllAsync()
        {
                if (!await TestDatabaseConnectionAsync())
                {
                return new List<ComplaintDto>();
                }

                var complaints = await _context.Complaints
                    .Include(c => c.User)
                    .ToListAsync();

                var complaintDtos = complaints.Select(c => new ComplaintDto
                {
                    Id = c.Id,
                    Category = c.Category,
                    Description = c.Description,
                    Date = c.Date,
                    Status = c.Status ?? "pending",
                    UserName = c.User != null ? c.User.Username : "Unknown",
                    UserId = c.UserId
                }).ToList();

                return complaintDtos;
        }

        public async Task<IEnumerable<ComplaintDto>> GetByUserIdAsync(long userId)
            {
                if (!await TestDatabaseConnectionAsync())
                {
                return new List<ComplaintDto>();
                }

                var userExists = await _context.Users.AnyAsync(u => u.Id == userId);
                if (!userExists)
                {
                    return new List<ComplaintDto>();
                }

                var totalComplaints = await _context.Complaints.CountAsync();
                var complaints = await _context.Complaints
                    .Where(c => c.UserId == userId)
                    .Include(c => c.User)
                    .ToListAsync();

                var complaintDtos = complaints.Select(c => new ComplaintDto
                {
                    Id = c.Id,
                    Category = c.Category,
                    Description = c.Description,
                    Date = c.Date,
                    Status = c.Status ?? "pending",
                    UserName = c.User != null ? c.User.Username : "Unknown",
                    UserId = c.UserId
                }).ToList();

                return complaintDtos;
        }

        public async Task<ComplaintDto?> GetByIdAsync(long id)
        {
            if (!await TestDatabaseConnectionAsync())
            {
                return null;
                }

                var complaint = await _context.Complaints
                    .Include(c => c.User)
                    .FirstOrDefaultAsync(c => c.Id == id);
                
                if (complaint == null)
                {
                    return null;
                }
                
                var dto = new ComplaintDto
                {
                    Id = complaint.Id,
                    Category = complaint.Category,
                    Description = complaint.Description,
                    Date = complaint.Date,
                    Status = complaint.Status,
                    UserName = complaint.User != null ? complaint.User.Username : "Unknown",
                    UserId = complaint.UserId
                };

                return dto;
        }

        public async Task<ComplaintDto?> CreateAsync(CreateComplaintDto dto, long userId)
        {
            if (!await TestDatabaseConnectionAsync())
            {
                return null;
            }

            var complaint = new Complaint
            {
                Category = dto.Category,
                Description = dto.Description,
                Date = dto.Date,
                UserId = userId,
                Status = "pending"
            };

            _context.Complaints.Add(complaint);
            await _context.SaveChangesAsync();
            await _context.Entry(complaint).Reference(c => c.User).LoadAsync();

            var result = new ComplaintDto
            {
                Id = complaint.Id,
                Category = complaint.Category,
                Description = complaint.Description,
                Date = complaint.Date,
                Status = complaint.Status,
                UserName = complaint.User != null ? complaint.User.Username : "Unknown",
                UserId = complaint.UserId
            };

            return result;
        }

        public async Task<ComplaintDto?> UpdateAsync(long id, UpdateComplaintDto dto)
        {
            if (!await TestDatabaseConnectionAsync())
            {
                return null;
                }

                var complaint = await _context.Complaints.FindAsync(id);
                if (complaint == null)
                {
                    return null;
                }

                complaint.Category = dto.Category;
                complaint.Description = dto.Description;
                complaint.Date = dto.Date;

                await _context.SaveChangesAsync();
                
                await _context.Entry(complaint).Reference(c => c.User).LoadAsync();
                
                var result = new ComplaintDto
                {
                    Id = complaint.Id,
                    Category = complaint.Category,
                    Description = complaint.Description,
                    Date = complaint.Date,
                    Status = complaint.Status,
                    UserName = complaint.User != null ? complaint.User.Username : "Unknown",
                    UserId = complaint.UserId
                };

                return result;
        }

        public async Task<bool> DeleteAsync(long id)
        {
            try
            {
                if (!await TestDatabaseConnectionAsync())
                {
                    throw new InvalidOperationException("Database connection failed");
                }

                var complaint = await _context.Complaints.FindAsync(id);
                if (complaint == null)
                {
                    return false;
                }

                _context.Complaints.Remove(complaint);
                
                await _context.SaveChangesAsync();
                
                return true;
            }
            catch (Exception)
            {
                throw;
            }
        }

        private async Task<bool> TestDatabaseConnectionAsync()
        {
            try
            {
                // Test basic connection
                var canConnect = await _context.Database.CanConnectAsync();
                
                if (!canConnect)
                {
                    return false;
                }
                
                // Test if we can execute a simple query
                try
                {
                    var userCount = await _context.Users.CountAsync();
                }
                catch (Exception)
                {
                    return false;
                }
                
                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }
    }
} 