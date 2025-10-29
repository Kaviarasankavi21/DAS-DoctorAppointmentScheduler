import api from './api';

export const getPatients = async (params = {}) => {
  const { data } = await api.get('Patient', { params });
  return data;
};

export const getPatient = async (id) => {
  const { data } = await api.get(`Patient/${id}`);
  return data;
};

export const createPatient = async (payload) => {
  const { data } = await api.post('Patient', payload);
  return data;
};

export const updatePatient = async (id, payload) => {
  const { data } = await api.put(`Patient/${id}`, payload);
  return data;
};

export const deletePatient = async (id) => {
  const { data } = await api.delete(`Patient/${id}`);
  return data;
};
