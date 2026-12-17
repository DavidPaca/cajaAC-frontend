import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function AmortizacionPage() {
    return (
        <div>
            <PageHeader
                title="Tabla de Amortización Detallada"
                subtitle="Cronograma de capital, interés, fechas y saldo por cada préstamo"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /prestamo', 'GET /prestamo-amortizacion/{prestamo_id}']}
                notas={['Selector de préstamo y resumen (monto, interés, total, capital pendiente)', 'Tabla: n.º de cuota, fecha, saldo inicial, capital, interés, cuota, saldo restante, estado', 'Exportar CSV e imprimir']}
            />
        </div>
    );
}

export default AmortizacionPage;
