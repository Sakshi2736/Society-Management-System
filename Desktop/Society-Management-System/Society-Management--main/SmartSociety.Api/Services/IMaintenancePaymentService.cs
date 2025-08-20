using SmartSociety.Api.DTO;

namespace SmartSociety.Api.Services
{
    public interface IMaintenancePaymentService
    {
        Task<IEnumerable<MaintenancePaymentDto>> GetAllAsync();
        Task<MaintenancePaymentDto?> GetByIdAsync(long id);
        Task<MaintenancePaymentDto?> CreateAsync(CreateMaintenancePaymentDto dto);
        Task<MaintenancePaymentDto?> UpdateAsync(long id, UpdateMaintenancePaymentDto dto);
        Task<bool> DeleteAsync(long id);
    }
} 