using SmartSociety.Api.DTO;

namespace SmartSociety.Api.Services
{
    public interface IComplaintService
    {
        Task<IEnumerable<ComplaintDto>> GetAllAsync();
        Task<IEnumerable<ComplaintDto>> GetByUserIdAsync(long userId);
        Task<ComplaintDto?> GetByIdAsync(long id);
        Task<ComplaintDto?> CreateAsync(CreateComplaintDto dto, long userId);
        Task<ComplaintDto?> UpdateAsync(long id, UpdateComplaintDto dto);
        Task<bool> DeleteAsync(long id);
    }
} 