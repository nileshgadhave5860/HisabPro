import apiService from './apiService';

// Module API endpoints
const MODULE_ENDPOINTS = {
  CREATE: '/module',
  GET_ALL: '/module',
  UPDATE: '/module',
};

class ModuleService {
  async createModule(data) {
    return await apiService.post(MODULE_ENDPOINTS.CREATE, data);
  }

  async getAllModules() {
    return await apiService.get(MODULE_ENDPOINTS.GET_ALL);
  }

  async updateModule(data) {
    return await apiService.put(MODULE_ENDPOINTS.UPDATE, data);
  }
}

export default new ModuleService();
