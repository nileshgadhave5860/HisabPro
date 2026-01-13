namespace HisabPro.DAL.Repositories;
using HisabPro.DAL.Entities;
using HisabPro.DTO.Models;
using Microsoft.EntityFrameworkCore;
public interface IMenuRepository
{
   Task<ResponseDto> CreateMenuAsync(MenuRequestDto item);
  Task<List<MenuDto>> GetAllMenusAsync(int SectionId);
  Task<ResponseDto> UpdateMenuAsync(MenuDto item);
}
public class MenuRepository : IMenuRepository
{
    private readonly HisabProDbContext _context;
    public MenuRepository(HisabProDbContext context)
    {
        _context = context;
    }

    public async Task<ResponseDto> CreateMenuAsync(MenuRequestDto item)
    {
        Menu data = new Menu
        {
            MenuName = item.MenuName,           
            IsActive = true,
            SectionId = item.SectionId,
            RoutePath = item.RoutePath,
            Icon = item.Icon,
            CreatedAt = DateTime.UtcNow
        };
        _context.Menus.Add(data);
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Menu created successfully."
        };
    }

    public async Task<List<MenuDto>> GetAllMenusAsync(int SectionId)
    {
        return await _context.Menus
            .Include(m => m.Section)
            .Where(m => m.SectionId== SectionId)
            .OrderBy(m => m.MenuName)
            .Select (m => new MenuDto
            {
                MenuId = m.MenuId,
                MenuName = m.MenuName,            
                IsActive = m.IsActive,
                SectionId = m.SectionId,
                RoutePath = m.RoutePath,
                Icon = m.Icon,               
                SectionName = m.Section != null ? m.Section.SectionName : null
                
            })
            .ToListAsync();
    }

   public async Task<ResponseDto> UpdateMenuAsync(MenuDto item)
    {
        var menu = await _context.Menus.FindAsync(item.MenuId);
        if (menu == null)
        {
            return new ResponseDto
            {
                IsSuccess = false,
                Message = "Menu not found."
            };
        }
        menu.MenuName = item.MenuName;
        menu.IsActive = item.IsActive;
        menu.SectionId = item.SectionId;
menu.RoutePath = item.RoutePath;
menu.Icon = item.Icon;
menu.CreatedAt = DateTime.UtcNow;
        _context.Menus.Update(menu);
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Menu updated successfully."
        };
    }
}