using HisabPro.BAL.Services;
using HisabPro.DAL.AccEntities;
using HisabPro.DTO.GSTModel;
using HisabPro.DTO.Models;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace HisabPro.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PartyController : ControllerBase
    {
        private readonly IPartyService _partyService;

        public PartyController(IPartyService partyService)
        {
            _partyService = partyService;
        }

      /*  [HttpGet("{partyId}")]
        public async Task<ActionResult<PartyDto>> GetPartyById(int partyId)
        {
            var party = await _partyService.GetPartyByIdAsync(partyId);
            if (party == null)
                return NotFound();
            return Ok(party);
        }
*/
        [HttpGet("client/{clientId}")]
        public async Task<ActionResult<List<PartyDto>>> GetAllParties(int clientId)
        {
            var parties = await _partyService.GetAllPartiesAsync(clientId);
            return Ok(parties);
        }

        [HttpPost]
        public async Task<ActionResult<ResponseDto>> AddParty([FromBody] PartyRequestDto partyDto)
        {
            var result = await _partyService.AddPartyAsync(partyDto);
            if (!result.IsSuccess)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpPut]
        public async Task<ActionResult<ResponseDto>> UpdateParty([FromBody] PartyUpdateRequestDto party)
        {
            var result = await _partyService.UpdatePartyAsync(party);
            if (!result.IsSuccess)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpGet("partytypes")]
        public async Task<ActionResult<List<PartyTypeDto>>> GetAllPartyTypes()
        {
            var types = await _partyService.GetAllPartyTypesAsync();
            return Ok(types);
        }
    }
}
