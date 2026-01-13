using Hisabpro.DTO.Models;
using HisabPro.BAL.Services;
using HisabPro.DAL.Entities;
using Microsoft.AspNetCore.Mvc;

namespace HisabPro.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SectionController : ControllerBase
    {
        private readonly ISectionService _sectionService;

        public SectionController(ISectionService sectionService)
        {
            _sectionService = sectionService;
        }


        [HttpPost]
        public async Task<IActionResult> CreateSection([FromBody] SectionRequestDto section)
        {
            var result = await _sectionService.CreateSectionAsync(section);
            if (result.IsSuccess)
            {
                return Ok(result);
            }
            return BadRequest(result);
        }

        [HttpGet("{moduleid}")]
        public async Task<IActionResult> GetAllSections(int moduleid)
        {
            var sections = await _sectionService.GetAllSectionsAsync(moduleid);
            return Ok(sections);
        }

        [HttpPut]
        public async Task<IActionResult> UpdateSection([FromBody] SectionDto section)
        {
            var result = await _sectionService.UpdateSectionAsync(section);
            if (result.IsSuccess)
            {
                return Ok(result);
            }
            return BadRequest(result);
        }
    }
}
