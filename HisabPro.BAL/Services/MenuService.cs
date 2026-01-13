using HisabPro.DAL.Repositories;
using HisabPro.DTO.Models;

namespace HisabPro.BAL.Services
{
    public interface IMenuService
    {
         Task<ResponseDto> CreateMenuAsync(MenuRequestDto item);
  Task<List<MenuDto>> GetAllMenusAsync(int SectionId);
  Task<ResponseDto> UpdateMenuAsync(MenuDto item);
    }

    public class MenuService : IMenuService
    {
        private readonly IMenuRepository _menuRepository;
        public MenuService(IMenuRepository menuRepository)
        {
            _menuRepository = menuRepository;
        }

        public async Task<ResponseDto> CreateMenuAsync(MenuRequestDto item)
        {
            return await _menuRepository.CreateMenuAsync(item);
        }

        public async Task<List<MenuDto>> GetAllMenusAsync(int sectionId)
        {
            return await _menuRepository.GetAllMenusAsync(sectionId);
        }

        public async Task<ResponseDto> UpdateMenuAsync(MenuDto item)
        {
            return await _menuRepository.UpdateMenuAsync(item);
        }
    }
}
