using Hisabpro.DTO.Models;
using HisabPro.DAL.Entities;
using HisabPro.DAL.Repositories;
using HisabPro.DTO.Models;

namespace HisabPro.BAL.Services
{
    public interface ISectionService
    {
        Task<ResponseDto> CreateSectionAsync(SectionRequestDto item);
       Task<List<SectionDto>> GetAllSectionsAsync(int moduleid);
       Task<ResponseDto> UpdateSectionAsync(SectionDto item);
    }

    public class SectionService : ISectionService
    {
        private readonly ISectionRepositories _sectionRepository;

        public SectionService(ISectionRepositories sectionRepository)
        {
            _sectionRepository = sectionRepository;
        }

        public async Task<ResponseDto> CreateSectionAsync(SectionRequestDto item)
        {
            return await _sectionRepository.CreateSectionAsync(item);
        }

        public async Task<List<SectionDto>> GetAllSectionsAsync(int moduleid)
        {
           return await _sectionRepository.GetAllSectionsAsync(moduleid);
        }

        public async Task<ResponseDto> UpdateSectionAsync(SectionDto item)
        {
           return await _sectionRepository.UpdateSectionAsync(item);
        }
    }
}
