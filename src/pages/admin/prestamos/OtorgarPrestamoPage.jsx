import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function OtorgarPrestamoPage() {
    return (
        <div>
            <PageHeader
                title="Otorgar Préstamo"
                subtitle="Febrero a Noviembre fuera de fechas de corte; un solo préstamo activo por socio"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /prestamo-simular', 'POST /prestamo-create', 'GET /prestamo']}
                notas={['Formulario: socio, fecha, monto, interés mensual, cuotas (máx. según el mes), destino', 'Simulación automática de cuotas hasta Diciembre', 'Historial de préstamos con estado']}
            />
        </div>
    );
}

export default OtorgarPrestamoPage;
