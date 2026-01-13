using HisabPro.DAL.Entities;
using HisabPro.DTO.Models;
using Microsoft.EntityFrameworkCore;

namespace HisabPro.DAL.Repositories
{
    public interface IModuleRepositories
    {
        Task<ResponseDto> CreateModuleAsync(Module Item);
        Task<List<ModelResponseDto>> GetAllModulesAsync();
        Task<ResponseDto> UpdateModuleAsync(ModelResponseDto Item);
    }
    public class ModuleRepositories:IModuleRepositories
    {
        private readonly HisabProDbContext _context;
        public ModuleRepositories(HisabProDbContext context)
        {
            _context = context;
        }
        public async Task<ResponseDto> CreateModuleAsync(Module Item)
        {
            _context.Modules.Add(Item);
            await _context.SaveChangesAsync();
            return new ResponseDto
            {
                IsSuccess = true,
                Message = "Module created successfully."
            };
        }
        public async Task<List<ModelResponseDto>> GetAllModulesAsync()
        {
            var data = await _context.Modules            
            .OrderBy(m => m.ModuleName)
            .Select(m => new ModelResponseDto
            {
                 IsActive = m.IsActive,
                ModuleId = m.ModuleId,
                ModuleName = m.ModuleName,
                Description = m.Description
            }).ToListAsync();
            return data;
        }
        public async Task<ResponseDto> UpdateModuleAsync(ModelResponseDto Item)
        {
            var module = await _context.Modules.FindAsync(Item.ModuleId);
            if (module == null)
            {
                return new ResponseDto
                {
                    IsSuccess = false,
                    Message = "Module not found."
                };
            }

            module.ModuleName = Item.ModuleName;
            module.Description = Item.Description;
            module.IsActive = Item.IsActive;
            module.CreatedAt= DateTime.UtcNow;

            _context.Modules.Update(module);
            await _context.SaveChangesAsync();

            return new ResponseDto
            {
                IsSuccess = true,
                Message = "Module updated successfully."
            };
        }

    }

}