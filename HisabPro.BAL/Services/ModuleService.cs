using HisabPro.DAL.Entities;
using HisabPro.DAL.Repositories;
using HisabPro.DTO.Models;

namespace HisabPro.BAL.Services
{
    public interface IModuleService
    {
        Task<ResponseDto> CreateModuleAsync(Module module);
        Task<List<ModelResponseDto>> GetAllModulesAsync();
        Task<ResponseDto> UpdateModuleAsync(ModelResponseDto module);
    }

    public class ModuleService : IModuleService
    {
        private readonly IModuleRepositories _moduleRepository;

        public ModuleService(IModuleRepositories moduleRepository)
        {
            _moduleRepository = moduleRepository;
        }

        public async Task<ResponseDto> CreateModuleAsync(Module module)
        {
            return await _moduleRepository.CreateModuleAsync(module);
        }

        public async Task<List<ModelResponseDto>> GetAllModulesAsync()
        {
            return await _moduleRepository.GetAllModulesAsync();
        }

        public async Task<ResponseDto> UpdateModuleAsync(ModelResponseDto module)
        {
            return await _moduleRepository.UpdateModuleAsync(module);
        }
    }
}
