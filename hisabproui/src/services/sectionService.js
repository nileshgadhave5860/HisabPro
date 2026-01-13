
import apiService from './apiService';

const SECTION_ENDPOINTS = {
  CREATE: '/section',
  GET_ALL: '/section',
  UPDATE: '/section',
};

class SectionService {
  async createSection(data) {
    return await apiService.post(SECTION_ENDPOINTS.CREATE, data);
  }

  async getAllSections(moduleId) {
    // If moduleId is provided, fetch sections for that module
    if (moduleId) {
      return await apiService.get(`${SECTION_ENDPOINTS.GET_ALL}/${moduleId}`);
    }
    // Otherwise, fetch all sections (if API supports it)
    return await apiService.get(SECTION_ENDPOINTS.GET_ALL);
  }

  async updateSection(data) {
    return await apiService.put(SECTION_ENDPOINTS.UPDATE, data);
  }
}

export default new SectionService();
