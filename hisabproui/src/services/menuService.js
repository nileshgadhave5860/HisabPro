import apiService from './apiService';

const MENU_ENDPOINTS = {
  CREATE: '/menu',
  GET_ALL: '/menu',
  UPDATE: '/menu',
};

class MenuService {
  async createMenu(data) {
    return await apiService.post(MENU_ENDPOINTS.CREATE, data);
  }

  async getAllMenus(sectionId) {
    // Fetch menus for a specific section
    if (sectionId) {
      return await apiService.get(`${MENU_ENDPOINTS.GET_ALL}/${sectionId}`);
    }
    // Otherwise, fetch all menus (if API supports it)
    return await apiService.get(MENU_ENDPOINTS.GET_ALL);
  }

  async updateMenu(data) {
    return await apiService.put(MENU_ENDPOINTS.UPDATE, data);
  }
}

export default new MenuService();
