import apiRest from './ApiRest';

const getCiclos = async () => (await apiRest.get('/ciclo')).data;
const getCicloActivo = async () => (await apiRest.get('/ciclo-active')).data;
const getCicloCalendario = async (ciclo_id) => (await apiRest.get(`/ciclo-calendario/${ciclo_id}`)).data;
const validarFechaCiclo = async (fecha) => (await apiRest.get('/ciclo-validar-fecha', { params: { fecha } })).data;
const createCiclo = async (data) => (await apiRest.post('/ciclo-create', data)).data;
const updateCiclo = async (ciclo_id, data) => (await apiRest.post(`/ciclo-update/${ciclo_id}`, data)).data;
const createFechaCorte = async (data) => (await apiRest.post('/fecha-corte-create', data)).data;
const deleteFechaCorte = async (fecha_corte_id) => (await apiRest.post(`/fecha-corte-delete/${fecha_corte_id}`)).data;
const getPanel = async (ciclo_id) => (await apiRest.get(`/panel/${ciclo_id}`)).data;

export {
    getCiclos, getCicloActivo, getCicloCalendario, validarFechaCiclo,
    createCiclo, updateCiclo, createFechaCorte, deleteFechaCorte, getPanel,
};
