import apiService from '../apiService';

const API_BASE = '/party';

export const getPartyById = async (partyId) => {
  return await apiService.get(`${API_BASE}/${partyId}`);
};

export const getAllParties = async (clientId) => {
  return await apiService.get(`${API_BASE}/client/${clientId}`);
};

export const addParty = async (partyDto) => {
  return await apiService.post(`${API_BASE}`, partyDto);
};

export const updateParty = async (partyDto) => {
  return await apiService.put(`${API_BASE}`, partyDto);
};

export const getAllPartyTypes = async () => {
  return await apiService.get(`${API_BASE}/partytypes`);
};
