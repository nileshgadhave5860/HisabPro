using HisabPro.BAL.Services;
using HisabPro.DTO.Models;
using Microsoft.AspNetCore.Mvc;

namespace HisabPro.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MenuController : ControllerBase
    {
        private readonly IMenuService _menuService;
        public MenuController(IMenuService menuService)
        {
            _menuService = menuService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateMenu([FromBody] MenuRequestDto menu)
        {
            var result = await _menuService.CreateMenuAsync(menu);
            if (result.IsSuccess)
            {
                return Ok(result);
            }
            return BadRequest(result);
        }

        [HttpGet("{sectionId}")]
        public async Task<IActionResult> GetAllMenus(int sectionId)
        {
            var menus = await _menuService.GetAllMenusAsync(sectionId);
            return Ok(menus);
        }

        [HttpPut]
        public async Task<IActionResult> UpdateMenu([FromBody] MenuDto menu)
        {
            var result = await _menuService.UpdateMenuAsync(menu);
            if (result.IsSuccess)
            {
                return Ok(result);
            }
            return BadRequest(result);
        }
    }
}
