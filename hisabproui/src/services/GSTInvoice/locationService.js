import apiService from '../apiService';

const COUNTRY_ENDPOINT = '/location/countries';
const STATE_ENDPOINT = '/location/states';

const partyService = {
  getAllCountries: async () => {
    return await apiService.get(COUNTRY_ENDPOINT);
  },
  getStatesByCountryId: async (countryId) => {
    return await apiService.get(`${STATE_ENDPOINT}/${countryId}`);
  },
};

export default partyService;
