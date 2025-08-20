using Microsoft.EntityFrameworkCore;
using SmartSociety.Api.Data;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Models;

namespace SmartSociety.Api.Services
{
    public class MaintenancePaymentService : IMaintenancePaymentService
    {
        private readonly SocietyDbContext _context;
        public MaintenancePaymentService(SocietyDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<MaintenancePaymentDto>> GetAllAsync()
        {
            return await _context.MaintenancePayments
                .Select(mp => new MaintenancePaymentDto
                {
                    Id = mp.Id,
                    Amount = mp.Amount,
                    PaymentDate = mp.PaymentDate,
                    Status = mp.Status
                })
                .ToListAsync();
        }

        public async Task<MaintenancePaymentDto?> GetByIdAsync(long id)
        {
            var mp = await _context.MaintenancePayments.FindAsync(id);
            if (mp == null) return null;
            return new MaintenancePaymentDto
            {
                Id = mp.Id,
                Amount = mp.Amount,
                PaymentDate = mp.PaymentDate,
                Status = mp.Status
            };
        }

        public async Task<MaintenancePaymentDto?> CreateAsync(CreateMaintenancePaymentDto dto)
        {
            var mp = new MaintenancePayment
            {
                Amount = dto.Amount,
                PaymentDate = dto.PaymentDate,
                Status = dto.Status
            };
            _context.MaintenancePayments.Add(mp);
            await _context.SaveChangesAsync();
            return new MaintenancePaymentDto
            {
                Id = mp.Id,
                Amount = mp.Amount,
                PaymentDate = mp.PaymentDate,
                Status = mp.Status
            };
        }

        public async Task<MaintenancePaymentDto?> UpdateAsync(long id, UpdateMaintenancePaymentDto dto)
        {
            var mp = await _context.MaintenancePayments.FindAsync(id);
            if (mp == null) return null;
            mp.Amount = dto.Amount;
            mp.PaymentDate = dto.PaymentDate;
            mp.Status = dto.Status;
            await _context.SaveChangesAsync();
            return new MaintenancePaymentDto
            {
                Id = mp.Id,
                Amount = mp.Amount,
                PaymentDate = mp.PaymentDate,
                Status = mp.Status
            };
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var mp = await _context.MaintenancePayments.FindAsync(id);
            if (mp == null) return false;
            _context.MaintenancePayments.Remove(mp);
            await _context.SaveChangesAsync();
            return true;
        }
    }
} 