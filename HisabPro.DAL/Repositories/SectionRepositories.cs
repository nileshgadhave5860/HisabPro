using Hisabpro.DTO.Models;
using HisabPro.DAL.Entities;
using HisabPro.DTO.Models;
using Microsoft.EntityFrameworkCore;

namespace HisabPro.DAL.Repositories
{
    public interface ISectionRepositories
    {
       Task<ResponseDto> CreateSectionAsync(SectionRequestDto item);
       Task<List<SectionDto>> GetAllSectionsAsync(int moduleid);
       Task<ResponseDto> UpdateSectionAsync(SectionDto item);
    }

    public class SectionRepositories : ISectionRepositories
    {
        private readonly HisabProDbContext _context;
        public SectionRepositories(HisabProDbContext context)
        {
            _context = context;
        }

        public async Task<ResponseDto> CreateSectionAsync(SectionRequestDto item)
        {
            var data =new Section
            {
                SectionName = item.SectionName,
                Description = item.Description,
                IsActive = item.IsActive,
                ModuleId = item.ModuleId,
                CreatedAt = DateTime.UtcNow
            };
            _context.Sections.Add(data);
            await _context.SaveChangesAsync();
            return new ResponseDto
            {
                IsSuccess = true,
                Message = "Section created successfully."
            };
        }

        public async Task<List<SectionDto>> GetAllSectionsAsync(int moduleid)
        {
            return await _context.Sections
                .Include(s => s.Module)
                .Where(s => s.ModuleId== moduleid)
                .OrderBy(s => s.SectionName)
                .Select(s => new SectionDto
                {
                    SectionId = s.SectionId,
                    SectionName = s.SectionName,
                    Description = s.Description,
                    IsActive = s.IsActive,
                    ModuleId = s.ModuleId,
                    ModuleName = s.Module.ModuleName
                })
                .ToListAsync();
        }

        public async Task<ResponseDto> UpdateSectionAsync(SectionDto item)
        {
            var section = await _context.Sections.FindAsync(item.SectionId);
            if (section == null)
            {
                return new ResponseDto
                {
                    IsSuccess = false,
                    Message = "Section not found."
                };
            }

            section.SectionName = item.SectionName;
            section.Description = item.Description;
            section.IsActive = item.IsActive;
            section.ModuleId = item.ModuleId;
            section.CreatedAt = DateTime.UtcNow;

            _context.Sections.Update(section);
            await _context.SaveChangesAsync();

            return new ResponseDto
            {
                IsSuccess = true,
                Message = "Section updated successfully."
            };
        }
    }
}
