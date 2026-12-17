// Formato de dinero y fechas para toda la app (USD, es-EC)
const money = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' });

export const formatMoney = (value) => money.format(Number(value ?? 0));

export const MESES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

export const formatDate = (value) => {
    if (!value) return '—';
    const [y, m, d] = String(value).slice(0, 10).split('-');
    return `${d} ${MESES[Number(m) - 1]?.slice(0, 3)} ${y}`;
};
