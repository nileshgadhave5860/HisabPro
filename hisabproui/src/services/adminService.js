import apiService from './apiService';

// Admin API endpoints
const ADMIN_ENDPOINTS = {
  // Module
  CREATE_MODULE: '/admin/module',
  GET_ALL_MODULES: '/admin/modules',
  GET_MODULES_BY_ROLE: (roleId) => `/admin/modules/by-role/${roleId}`,
  
  // Section
  CREATE_SECTION: '/admin/section',
  
  // Menu
  CREATE_MENU: '/admin/menu',
  
  // Role
  CREATE_ROLE: '/admin/role',
  UPDATE_ROLE_CONFIG: '/admin/role/module-config',
  GET_ROLE_MODULES: (roleId) => `/admin/role/${roleId}/modules`,
  
  // Auth
  REGISTER: '/admin/register',
  LOGIN: '/admin/login',
  CHECK_USER_EXISTS: (userName) => `/admin/check-user/${userName}`,
};

class AdminService {
  // Module methods
  async createModule(data) {
    return await apiService.post(ADMIN_ENDPOINTS.CREATE_MODULE, data);
  }

  async getAllModules() {
    return await apiService.get(ADMIN_ENDPOINTS.GET_ALL_MODULES);
  }

  async getModulesByRole(roleId) {
    return await apiService.get(ADMIN_ENDPOINTS.GET_MODULES_BY_ROLE(roleId));
  }

  // Section methods
  async createSection(data) {
    return await apiService.post(ADMIN_ENDPOINTS.CREATE_SECTION, data);
  }

  // Menu methods
  async createMenu(data) {
    return await apiService.post(ADMIN_ENDPOINTS.CREATE_MENU, data);
  }

  // Role methods
  async createRole(data) {
    return await apiService.post(ADMIN_ENDPOINTS.CREATE_ROLE, data);
  }

  async updateRoleModuleConfig(data) {
    return await apiService.put(ADMIN_ENDPOINTS.UPDATE_ROLE_CONFIG, data);
  }

  async getRoleModules(roleId) {
    return await apiService.get(ADMIN_ENDPOINTS.GET_ROLE_MODULES(roleId));
  }

  // Auth methods
  async register(data) {
    return await apiService.post(ADMIN_ENDPOINTS.REGISTER, data);
  }

  async login(credentials) {
    const response = await apiService.post(ADMIN_ENDPOINTS.LOGIN, credentials);
    
    if (response.isSuccess && response.userId) {
      // Store user data in localStorage
      localStorage.setItem('userData', JSON.stringify(response));
      
      // Note: If your API returns a JWT token, set it here
      // apiService.setAuthToken(response.token);
    }
    
    return response;
  }

  async checkUserExists(userName) {
    return await apiService.get(ADMIN_ENDPOINTS.CHECK_USER_EXISTS(userName));
  }

  async logout() {
    apiService.clearAuth();
  }

  getUserData() {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  }
}

export default new AdminService();
