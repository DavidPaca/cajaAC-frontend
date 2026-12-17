import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function ReporteSocioPage() {
    return (
        <div>
            <PageHeader
                title="Reporte Mensual Detallado por Socio"
                subtitle="Aportes, pagos de préstamos, saldo de deuda y liquidación proyectada"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /reporte-socio/{ciclo_socio_id}']}
                notas={['Selector de socio y KPIs (ahorro, saldo de préstamo, pagos, liquidación)', 'Detalle mensual Enero–Diciembre', 'Exportar CSV e imprimir']}
            />
        </div>
    );
}

export default ReporteSocioPage;
