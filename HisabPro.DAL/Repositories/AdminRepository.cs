

using System.Security.Cryptography.X509Certificates;
using HisabPro.DAL.Entities;
using HisabPro.DTO.Models;
using Microsoft.EntityFrameworkCore;

namespace HisabPro.DAL.Repositories;
public interface IAdminRepository
   
{
    Task<ResponseDto> CreateModuleAsync(Module Item);
    Task<List<Module>> GetAllModulesAsync();
    Task<List<Module>> GetAllModulesByMenuIdList(List<int> menuIds);
    Task<ResponseDto> CreateSectionAsync(Section Item);
    Task<ResponseDto> CreateMenuAsync(Menu Item);
    Task<ResponseDto> CreateRoleAsync(Role Item);
    Task<ResponseDto> UpdateRoleModuleConfigAsync(int roleId, string moduleConfig);
    Task<Role?> GetRoleByIdAsync(int roleId);
    Task<ResponseDto> CreateClientAsync(Client Item);
    Task<ResponseDto> CreateUserAsync(User Item);
    Task<User?> GetUserByUserNameAsync(string userName);
    Task<ResponseDto> CreateYearAsync(YearMaster Item);
    Task<YearMaster?> GetLastActiveYearByClientIdAsync(int clientId);
    Task<bool> CheckUserExistsAsync(string userName);
     Task<List<CountryDto>> GetAllCountriesAsync();
    Task<List<StateDto>> GetStatesByCountryIdAsync(int countryId);
}
public class AdminRepository:IAdminRepository
{
    private readonly HisabProDbContext _context;
    public AdminRepository(HisabProDbContext context)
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

    public async Task<List<Module>> GetAllModulesAsync()
    {
        var data = await _context.Modules .Include(m => m.Sections) .ThenInclude(s => s.Menus) 
        .Where(m => m.IsActive) 
        .OrderBy(m => m.ModuleName)
        .ToListAsync();  
        return data;
    }

    public async Task<List<Module>> GetAllModulesByMenuIdList(List<int> menuIds)
    {
        var modules = await _context.Modules
            .Include(m => m.Sections)
            .ThenInclude(s => s.Menus)
            .Where(m => m.IsActive && m.Sections.Any(s => s.Menus.Any(menu => menuIds.Contains(menu.MenuId) && menu.IsActive) && s.IsActive))
            .OrderBy(m => m.ModuleName)
            .ToListAsync();

        // Filter sections to only include those with matching menus
        foreach (var module in modules)
        {
            module.Sections = module.Sections
                .Where(s => s.IsActive && s.Menus.Any(m => menuIds.Contains(m.MenuId) && m.IsActive))
                .Select(s => new Section
                {
                    SectionId = s.SectionId,
                    ModuleId = s.ModuleId,
                    SectionName = s.SectionName,
                    Description = s.Description,
                    IsActive = s.IsActive,
                    CreatedAt = s.CreatedAt,
                    Menus = s.Menus.Where(m => menuIds.Contains(m.MenuId) && m.IsActive).ToList()
                })
                .ToList();
        }

        return modules;
    }
    
    public async Task<ResponseDto> CreateSectionAsync(Section Item)
    {
        _context.Sections.Add(Item);
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Section created successfully."
        };
    }
    public async Task<ResponseDto> CreateMenuAsync(Menu Item)
    {
        _context.Menus.Add(Item);
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Menu created successfully."
        };
    }

    public async Task<ResponseDto> CreateRoleAsync(Role Item)
    {
        _context.Roles.Add(Item);
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Role created successfully."
        };
    }

    public async Task<ResponseDto> UpdateRoleModuleConfigAsync(int roleId, string moduleConfig)
    {
        var role = await _context.Roles.FindAsync(roleId);
        if (role == null)
        {
            return new ResponseDto
            {
                IsSuccess = false,
                Message = "Role not found."
            };
        }

        role.ModuleConfig = moduleConfig;
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Role module configuration updated successfully."
        };
    }

    public async Task<Role?> GetRoleByIdAsync(int roleId)
    {
        return await _context.Roles.FindAsync(roleId);
    }

    public async Task<ResponseDto> CreateClientAsync(Client Item)
    {
        _context.Clients.Add(Item);
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Client created successfully."
        };
    }

    public async Task<ResponseDto> CreateUserAsync(User Item)
    {
        _context.Users.Add(Item);
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "User created successfully."
        };
    }

    public async Task<User?> GetUserByUserNameAsync(string userName)
    {
        return await _context.Users
            .Include(u => u.Role)
            .Include(u => u.Client)
            .FirstOrDefaultAsync(u => u.UserName == userName);
    }

    public async Task<ResponseDto> CreateYearAsync(YearMaster Item)
    {
        _context.YearMasters.Add(Item);
        await _context.SaveChangesAsync();
        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Year created successfully."
        };
    }

    public async Task<YearMaster?> GetLastActiveYearByClientIdAsync(int clientId)
    {
        return await _context.YearMasters
            .Where(y => y.ClientId == clientId && y.IsActive)
            .OrderByDescending(y => y.YearValue)
            .FirstOrDefaultAsync();
    }

    public async Task<bool> CheckUserExistsAsync(string userName)
    {
        return await _context.Users.AnyAsync(u => u.UserName == userName);
    }
    public async Task<List<CountryDto>> GetAllCountriesAsync()
    {
        return await _context.Countries
            .OrderBy(c => c.CountryName)
            .Select(c => new CountryDto
            {
                CountryId = c.CountryId,
                CountryName = c.CountryName,        
            })
            .ToListAsync();
    }       

    public async Task<List<StateDto>> GetStatesByCountryIdAsync(int countryId)
    {
        return await _context.States
            .Where(s => s.CountryId == countryId)
            .OrderBy(s => s.StateName)
            .Select(s => new StateDto
            {
                StateId = s.StateId,
                StateName = s.StateName,
               
             })
            .ToListAsync();
    }   
    
    
}

