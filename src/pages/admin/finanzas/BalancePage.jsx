import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function BalancePage() {
    return (
        <div>
            <PageHeader
                title="Balance Mensual y Anual de la Caja"
                subtitle="Ingresos por aportes, intereses, préstamos, saldo acumulado y división por socio"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /reporte-balance/{ciclo_id}']}
                notas={['Tarjetas: aportes, intereses, préstamos otorgados, saldo total ÷ socios', 'Desglose mensual Enero–Diciembre con flujo neto y saldo acumulado', 'Exportar CSV e imprimir']}
            />
        </div>
    );
}

export default BalancePage;
