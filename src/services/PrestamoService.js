import apiRest from './ApiRest';

const getPrestamos = async () => (await apiRest.get('/prestamo')).data;
const getPrestamo = async (prestamo_id) => (await apiRest.get(`/prestamo-unique/${prestamo_id}`)).data;
const simularPrestamo = async (params) => (await apiRest.get('/prestamo-simular', { params })).data;
const createPrestamo = async (data) => (await apiRest.post('/prestamo-create', data)).data;
const getAmortizacion = async (prestamo_id) => (await apiRest.get(`/prestamo-amortizacion/${prestamo_id}`)).data;
const getCuotasPendientes = async () => (await apiRest.get('/cuota-pendientes')).data;
const cobrarCuota = async (cuota_id, data) => (await apiRest.post(`/cuota-cobrar/${cuota_id}`, data)).data;

export {
    getPrestamos, getPrestamo, simularPrestamo, createPrestamo,
    getAmortizacion, getCuotasPendientes, cobrarCuota,
};
