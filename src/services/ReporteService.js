import apiRest from './ApiRest';

const getReporteSocio = async (ciclo_socio_id) => (await apiRest.get(`/reporte-socio/${ciclo_socio_id}`)).data;
const getReporteBalance = async (ciclo_id) => (await apiRest.get(`/reporte-balance/${ciclo_id}`)).data;

export { getReporteSocio, getReporteBalance };
