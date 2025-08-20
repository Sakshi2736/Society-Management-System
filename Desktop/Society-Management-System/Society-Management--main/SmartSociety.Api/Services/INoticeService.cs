using SmartSociety.Api.DTO;

namespace SmartSociety.Api.Services
{
    public interface INoticeService
    {
        Task<IEnumerable<NoticeDto>> GetAllAsync();
        Task<NoticeDto?> GetByIdAsync(long id);
        Task<NoticeDto> CreateAsync(CreateNoticeDto dto);
        Task<NoticeDto?> UpdateAsync(long id, UpdateNoticeDto dto);
        Task<bool> DeleteAsync(long id);
    }
} 