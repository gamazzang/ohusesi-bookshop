import { api } from "../api.js";
const RESOURCE = "events.json";
export async function getServiceList(params) {
  return await api.get(RESOURCE, params);
}
export async function getService(id) {
  return await api.get(`${RESOURCE}/${id}`);
}
export async function createService(data) {
  return await api.post(`${RESOURCE}`, data);
}
export async function patchService(id, data) {
  return await api.patch(`${RESOURCE}/${id}`, data);
}
export async function deleteService(path, id) {
  return await api.delete(`${RESOURCE}/${id}`);
}
