import apiService from './apiService';

const LOCATION_ENDPOINTS = {
  COUNTRIES: '/location/countries',
  STATES: '/location/states',
};

class LocationService {
  async getAllCountries() {
    return await apiService.get(LOCATION_ENDPOINTS.COUNTRIES);
  }

  async getStatesByCountryId(countryId) {
    return await apiService.get(`${LOCATION_ENDPOINTS.STATES}/${countryId}`);
  }
}

export default new LocationService();
