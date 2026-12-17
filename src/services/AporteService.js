import apiRest from './ApiRest';

const getAporteMatriz = async (ciclo_id) => (await apiRest.get(`/aporte-matriz/${ciclo_id}`)).data;
const createAporte = async (data) => (await apiRest.post('/aporte-create', data)).data;
const deleteAporte = async (aporte_id) => (await apiRest.post(`/aporte-delete/${aporte_id}`)).data;

export { getAporteMatriz, createAporte, deleteAporte };
