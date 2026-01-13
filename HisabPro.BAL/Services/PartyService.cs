using HisabPro.DAL.AccEntities;
using HisabPro.DAL.Repositories;
using HisabPro.DTO.GSTModel;
using HisabPro.DTO.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace HisabPro.BAL.Services
{
    public interface IPartyService
    {
        Task<PartyDto> GetPartyByIdAsync(int partyId);
        Task<List<PartyDto>> GetAllPartiesAsync(int clientId);
        Task<ResponseDto> AddPartyAsync(PartyRequestDto partyDto);
        Task<ResponseDto> UpdatePartyAsync(PartyUpdateRequestDto party);
        Task<List<PartyTypeDto>> GetAllPartyTypesAsync();
    }

    public class PartyService : IPartyService
    {
        private readonly IPartyRepository _partyRepository;

        public PartyService(IPartyRepository partyRepository)
        {
            _partyRepository = partyRepository;
        }

        public async Task<PartyDto> GetPartyByIdAsync(int partyId)
        {
            return await _partyRepository.GetPartyByIdAsync(partyId);
        }

        public async Task<List<PartyDto>> GetAllPartiesAsync(int clientId)
        {
            return await _partyRepository.GetAllPartiesAsync(clientId);
        }

        public async Task<ResponseDto> AddPartyAsync(PartyRequestDto partyDto)
        {
            return await _partyRepository.AddPartyAsync(partyDto);
        }

        public async Task<ResponseDto> UpdatePartyAsync(PartyUpdateRequestDto party)
        {
            return await _partyRepository.UpdatePartyAsync(party);
        }

        public async Task<List<PartyTypeDto>> GetAllPartyTypesAsync()
        {
            return await _partyRepository.GetAllPartyTypesAsync();
        }
    }
}
