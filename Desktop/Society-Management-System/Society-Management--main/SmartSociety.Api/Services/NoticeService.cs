using Microsoft.EntityFrameworkCore;
using SmartSociety.Api.Data;
using SmartSociety.Api.DTO;
using SmartSociety.Api.Models;

namespace SmartSociety.Api.Services
{
    public class NoticeService : INoticeService
    {
        private readonly SocietyDbContext _context;
        public NoticeService(SocietyDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<NoticeDto>> GetAllAsync()
        {
            return await _context.Notices
                .Select(n => new NoticeDto
                {
                    Id = n.Id,
                    Title = n.Title,
                    Content = n.Content,
                    Date = n.Date
                })
                .ToListAsync();
        }

        public async Task<NoticeDto?> GetByIdAsync(long id)
        {
            var n = await _context.Notices.FindAsync(id);
            if (n == null) return null;
            return new NoticeDto
            {
                Id = n.Id,
                Title = n.Title,
                Content = n.Content,
                Date = n.Date
            };
        }

        public async Task<NoticeDto> CreateAsync(CreateNoticeDto dto)
        {
            var n = new Notice
            {
                Title = dto.Title,
                Content = dto.Content,
                Date = dto.Date
            };
            _context.Notices.Add(n);
            await _context.SaveChangesAsync();
            return new NoticeDto
            {
                Id = n.Id,
                Title = n.Title,
                Content = n.Content,
                Date = n.Date
            };
        }

        public async Task<NoticeDto?> UpdateAsync(long id, UpdateNoticeDto dto)
        {
            var n = await _context.Notices.FindAsync(id);
            if (n == null) return null;
            n.Title = dto.Title;
            n.Content = dto.Content;
            n.Date = dto.Date;
            await _context.SaveChangesAsync();
            return new NoticeDto
            {
                Id = n.Id,
                Title = n.Title,
                Content = n.Content,
                Date = n.Date
            };
        }

        public async Task<bool> DeleteAsync(long id)
        {
            var n = await _context.Notices.FindAsync(id);
            if (n == null) return false;
            _context.Notices.Remove(n);
            await _context.SaveChangesAsync();
            return true;
        }
    }
} 