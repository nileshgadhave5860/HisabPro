using HisabPro.DAL.Entities;
using HisabPro.DAL.Repositories;
using HisabPro.DTO.Models;
using System.Text.Json;

namespace HisabPro.BAL.Services;
public interface IAdminService
{
    Task<ResponseDto> CreateModuleAsync(CreateModuleRequestDto requestDto);
     Task<List<Module>> GetAllModulesAsync();
     Task<List<Module>> GetAllModulesByMenuIdList(List<int> menuIds);
     Task<ResponseDto> CreateSectionAsync(CreateSectionRequestDto requestDto);
     Task<ResponseDto> CreateMenuAsync(CreateMenuRequestDto requestDto);
     Task<ResponseDto> CreateRoleAsync(CreateRoleRequestDto requestDto);
     Task<ResponseDto> UpdateRoleModuleConfigAsync(UpdateRoleModuleConfigDto requestDto);
     Task<List<Module>> GetModulesByRoleIdAsync(int roleId);
     Task<ResponseDto> CreateClientAsync(CreateClientRequestDto requestDto);
     Task<ResponseDto> RegisterClientAsync(ClientRegistrationDto requestDto);
     Task<LoginResponseDto> LoginAsync(LoginRequestDto requestDto);
     Task<bool> CheckUserExistsAsync(string userName);
}
public class  AdminService:IAdminService
{
   private readonly IAdminRepository _adminRepository;
    public AdminService(IAdminRepository adminRepository)
    {
         _adminRepository = adminRepository;

    }
    public async Task<ResponseDto> CreateModuleAsync(CreateModuleRequestDto requestDto)
    {
        var module = new Module
        {
            ModuleName = requestDto.ModuleName,
            Description = requestDto.Description,
            IsActive = true
        };

        return await _adminRepository.CreateModuleAsync(module);
    }

    public Task<List<Module>> GetAllModulesAsync()
    {
        return _adminRepository.GetAllModulesAsync();
    }

    public Task<List<Module>> GetAllModulesByMenuIdList(List<int> menuIds)
    {
        return _adminRepository.GetAllModulesByMenuIdList(menuIds);
    }

    public async Task<ResponseDto> CreateSectionAsync(CreateSectionRequestDto requestDto)
    {
        var sectionItem = new Section
        {
            ModuleId = requestDto.ModuleId,
            SectionName = requestDto.SectionName,
            Description = requestDto.Description,
            IsActive = true
        };

        return await _adminRepository.CreateSectionAsync(sectionItem);
    }
    public async Task<ResponseDto> CreateMenuAsync(CreateMenuRequestDto requestDto)
    {
        var menuItem =new Menu
        {
            SectionId = requestDto.SectionId,
            MenuName = requestDto.MenuName,
            RoutePath = requestDto.RoutePath,
            Icon = requestDto.Icon,
            DisplayOrder = requestDto.DisplayOrder,
            IsActive = true
        };
        return await _adminRepository.CreateMenuAsync(menuItem);
    }

    public async Task<ResponseDto> CreateRoleAsync(CreateRoleRequestDto requestDto)
    {
        var moduleConfig = new ModuleConfigDto
        {
            MenuIds = requestDto.MenuIds
        };

        var role = new Role
        {
            ClientId = requestDto.ClientId,
            RoleName = requestDto.RoleName,
            IsAdmin = requestDto.IsAdmin,
            ModuleConfig = JsonSerializer.Serialize(moduleConfig)
        };

        return await _adminRepository.CreateRoleAsync(role);
    }

    public async Task<ResponseDto> UpdateRoleModuleConfigAsync(UpdateRoleModuleConfigDto requestDto)
    {
        var moduleConfig = new ModuleConfigDto
        {
            MenuIds = requestDto.MenuIds
        };

        var moduleConfigJson = JsonSerializer.Serialize(moduleConfig);
        return await _adminRepository.UpdateRoleModuleConfigAsync(requestDto.RoleId, moduleConfigJson);
    }

    public async Task<List<Module>> GetModulesByRoleIdAsync(int roleId)
    {
        var role = await _adminRepository.GetRoleByIdAsync(roleId);
        if (role == null)
        {
            return new List<Module>();
        }

        var moduleConfig = JsonSerializer.Deserialize<ModuleConfigDto>(role.ModuleConfig);
        if (moduleConfig == null || !moduleConfig.MenuIds.Any())
        {
            return new List<Module>();
        }

        return await _adminRepository.GetAllModulesByMenuIdList(moduleConfig.MenuIds);
    }

    public async Task<ResponseDto> CreateClientAsync(CreateClientRequestDto requestDto)
    {
        var client = new Client
        {
            ClientName = requestDto.ClientName,
            ContactPerson = requestDto.ContactPerson,
            Phone = requestDto.Phone,
            Email = requestDto.Email,
            Address = requestDto.Address,
            City = requestDto.City,
            StateId = requestDto.StateId,
            CountryId = requestDto.CountryId,
            Gstin = requestDto.Gstin,
            Pan = requestDto.Pan,
            IsActive = true
        };

        return await _adminRepository.CreateClientAsync(client);
    }

    public async Task<ResponseDto> RegisterClientAsync(ClientRegistrationDto requestDto)
    {
        // Step 1: Create Client
        var client = new Client
        {
            ClientName = requestDto.ClientName,
            ContactPerson = requestDto.ContactPerson,
            Phone = requestDto.Phone,
            Email = requestDto.Email,
            Address = requestDto.Address,
            City = requestDto.City,
            StateId = requestDto.StateId,
            CountryId = requestDto.CountryId,
            Gstin = requestDto.Gstin,
            Pan = requestDto.Pan,
            IsActive = true
        };

        var clientResult = await _adminRepository.CreateClientAsync(client);
        if (!clientResult.IsSuccess)
        {
            return clientResult;
        }

        // Step 2: Create Admin Role for the Client
        var moduleConfig = new ModuleConfigDto
        {
            MenuIds = requestDto.MenuIds
        };

        var role = new Role
        {
            ClientId = client.ClientId,
            RoleName = "Admin",
            IsAdmin = true,
            ModuleConfig = JsonSerializer.Serialize(moduleConfig)
        };

        var roleResult = await _adminRepository.CreateRoleAsync(role);
        if (!roleResult.IsSuccess)
        {
            return roleResult;
        }

        // Step 3: Create Admin User
        var user = new User
        {
            ClientId = client.ClientId,
            RoleId = role.RoleId,
            UserName = requestDto.UserName,
            FullName = requestDto.FullName,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(requestDto.Password),
            IsAdmin = true
        };

        var userResult = await _adminRepository.CreateUserAsync(user);
        if (!userResult.IsSuccess)
        {
            return userResult;
        }

        // Step 4: Create Initial Year Record
        var yearMaster = new YearMaster
        {
            ClientId = client.ClientId,
            YearValue = requestDto.YearValue,
            IsActive = true
        };

        var yearResult = await _adminRepository.CreateYearAsync(yearMaster);
        if (!yearResult.IsSuccess)
        {
            return yearResult;
        }

        return new ResponseDto
        {
            IsSuccess = true,
            Message = "Client registration completed successfully. Client, Admin role, Admin user, and initial year created."
        };
    }

    public async Task<LoginResponseDto> LoginAsync(LoginRequestDto requestDto)
    {
        // Find user by username
        var user = await _adminRepository.GetUserByUserNameAsync(requestDto.UserName);
        
        if (user == null)
        {
            return new LoginResponseDto
            {
                IsSuccess = false,
                Message = "Invalid username or password."
            };
        }

        // Verify password
        bool isPasswordValid = BCrypt.Net.BCrypt.Verify(requestDto.Password, user.PasswordHash);
        
        if (!isPasswordValid)
        {
            return new LoginResponseDto
            {
                IsSuccess = false,
                Message = "Invalid username or password."
            };
        }

        // Get last active year for the client
        var lastYear = await _adminRepository.GetLastActiveYearByClientIdAsync(user.ClientId);

        // Return user information
        return new LoginResponseDto
        {
            IsSuccess = true,
            Message = "Login successful.",
            UserId = user.UserId,
            FullName = user.FullName,
            ClientId = user.ClientId,
            RoleId = user.RoleId,
            RoleName = user.Role?.RoleName,
            IsAdmin = user.IsAdmin,
            YearId = lastYear?.YearId,
            YearValue = lastYear?.YearValue,
            Language = "EN"
        };
    }

    public async Task<bool> CheckUserExistsAsync(string userName)
    {
        return await _adminRepository.CheckUserExistsAsync(userName);
    }
   
}