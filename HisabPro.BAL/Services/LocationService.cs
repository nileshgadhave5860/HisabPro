using HisabPro.DTO.Models;
using HisabPro.DAL.Repositories;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace HisabPro.BAL.Services
{
    public interface ILocationService
    {
        Task<List<CountryDto>> GetAllCountriesAsync();
        Task<List<StateDto>> GetStatesByCountryIdAsync(int countryId);
    }

    public class LocationService : ILocationService
    {
        private readonly IAdminRepository _adminRepository;
        public LocationService(IAdminRepository adminRepository)
        {
            _adminRepository = adminRepository;
        }

        public async Task<List<CountryDto>> GetAllCountriesAsync()
        {
            return await _adminRepository.GetAllCountriesAsync();
        }

        public async Task<List<StateDto>> GetStatesByCountryIdAsync(int countryId)
        {
            return await _adminRepository.GetStatesByCountryIdAsync(countryId);
        }
    }
}
