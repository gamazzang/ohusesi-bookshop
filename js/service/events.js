import { api } from "../api.js";

export async function getServiceList(path, params) {
  return await api.get(`${path}`, params);
}
export async function getService(path, id) {
  return await api.get(`${path}/${id}`);
}
export async function createService(path, data) {
  return await api.post(`${path}`, data);
}
export async function patchService(path, id, data) {
  return await api.patch(`${path}/${id}`, data);
}
export async function deleteService(path, id) {
  return await api.delete(`${path}/${id}`);
}
