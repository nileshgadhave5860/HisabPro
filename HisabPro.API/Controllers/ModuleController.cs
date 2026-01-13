using HisabPro.BAL.Services;
using HisabPro.DAL.Entities;
using HisabPro.DTO.Models;
using Microsoft.AspNetCore.Mvc;

namespace HisabPro.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ModuleController : ControllerBase
    {
        private readonly IModuleService _moduleService;

        public ModuleController(IModuleService moduleService)
        {
            _moduleService = moduleService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateModule([FromBody] Module module)
        {
            var result = await _moduleService.CreateModuleAsync(module);
            if (result.IsSuccess)
            {
                return Ok(result);
            }
            return BadRequest(result);
        }

        [HttpGet]
        public async Task<IActionResult> GetAllModules()
        {
            var modules = await _moduleService.GetAllModulesAsync();
            return Ok(modules);
        }

        [HttpPut]
        public async Task<IActionResult> UpdateModule([FromBody] ModelResponseDto module)
        {
            var result = await _moduleService.UpdateModuleAsync(module);
            if (result.IsSuccess)
            {
                return Ok(result);
            }
            return BadRequest(result);
        }
    }
}
