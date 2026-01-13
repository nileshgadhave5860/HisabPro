using HisabPro.BAL.Services;
using HisabPro.DTO.Models;
using Microsoft.AspNetCore.Mvc;

namespace HisabPro.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AdminController : ControllerBase
{
    private readonly IAdminService _adminService;

    public AdminController(IAdminService adminService)
    {
        _adminService = adminService;
    }

    [HttpPost("CreateModule")]
    public async Task<IActionResult> CreateModule([FromBody] CreateModuleRequestDto requestDto)
    {
        var response = await _adminService.CreateModuleAsync(requestDto);
        
        if (response.IsSuccess)
        {
            return Ok(response);
        }
        
        return BadRequest(response);
    }

    [HttpGet("modules")]
    public async Task<IActionResult> GetAllModules()
    {
        var modules = await _adminService.GetAllModulesAsync();
        return Ok(modules);
    }

    [HttpGet("modules/by-role/{roleId}")]
    public async Task<IActionResult> GetModulesByRole(int roleId)
    {
        var modules = await _adminService.GetModulesByRoleIdAsync(roleId);
        return Ok(modules);
    }

    [HttpPost("section")]
    public async Task<IActionResult> CreateSection([FromBody] CreateSectionRequestDto requestDto)
    {
        var response = await _adminService.CreateSectionAsync(requestDto);
        
        if (response.IsSuccess)
        {
            return Ok(response);
        }
        
        return BadRequest(response);
    }

    [HttpPost("menu")]
    public async Task<IActionResult> CreateMenu([FromBody] CreateMenuRequestDto requestDto)
    {
        var response = await _adminService.CreateMenuAsync(requestDto);
        
        if (response.IsSuccess)
        {
            return Ok(response);
        }
        
        return BadRequest(response);
    }

    [HttpPost("role")]
    public async Task<IActionResult> CreateRole([FromBody] CreateRoleRequestDto requestDto)
    {
        var response = await _adminService.CreateRoleAsync(requestDto);
        
        if (response.IsSuccess)
        {
            return Ok(response);
        }
        
        return BadRequest(response);
    }

    [HttpPut("role/module-config")]
    public async Task<IActionResult> UpdateRoleModuleConfig([FromBody] UpdateRoleModuleConfigDto requestDto)
    {
        var response = await _adminService.UpdateRoleModuleConfigAsync(requestDto);
        
        if (response.IsSuccess)
        {
            return Ok(response);
        }
        
        return BadRequest(response);
    }

    [HttpGet("role/{roleId}/modules")]
    public async Task<IActionResult> GetModulesByRoleId(int roleId)
    {
        var modules = await _adminService.GetModulesByRoleIdAsync(roleId);
        return Ok(modules);
    }

    [HttpPost("register")]
    public async Task<IActionResult> RegisterClient([FromBody] ClientRegistrationDto requestDto)
    {
        var response = await _adminService.RegisterClientAsync(requestDto);
        
        if (response.IsSuccess)
        {
            return Ok(response);
        }
        
        return BadRequest(response);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequestDto requestDto)
    {
        var response = await _adminService.LoginAsync(requestDto);
        
        if (response.IsSuccess)
        {
            return Ok(response);
        }
        
        return Unauthorized(response);
    }

    [HttpGet("check-user/{userName}")]
    public async Task<IActionResult> CheckUserExists(string userName)
    {
        var exists = await _adminService.CheckUserExistsAsync(userName);
        return Ok(new { exists });
    }
}

