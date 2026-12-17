import apiRest from './ApiRest';

const getSocios = async () => (await apiRest.get('/socio')).data;
const createSocio = async (data) => (await apiRest.post('/socio-create', data)).data;
const updateSocio = async (socio_id, data) => (await apiRest.post(`/socio-update/${socio_id}`, data)).data;
const deleteSocio = async (socio_id) => (await apiRest.post(`/socio-delete/${socio_id}`)).data;

export { getSocios, createSocio, updateSocio, deleteSocio };
