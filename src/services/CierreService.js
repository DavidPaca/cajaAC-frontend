import apiRest from './ApiRest';

const getCierrePreview = async (ciclo_id) => (await apiRest.get(`/cierre-preview/${ciclo_id}`)).data;
const ejecutarCierre = async (ciclo_id) => (await apiRest.post(`/cierre-ejecutar/${ciclo_id}`)).data;

export { getCierrePreview, ejecutarCierre };
