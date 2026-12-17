import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function CierrePage() {
    return (
        <div>
            <PageHeader
                title="Cierre Anual y Reparto de Ganancias"
                subtitle="Todos los préstamos cancelados; ganancias en partes iguales y caja en 0"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /cierre-preview/{ciclo_id}', 'POST /cierre-ejecutar/{ciclo_id}']}
                notas={['Aviso de préstamos activos pendientes de cobro', 'Reparto individual: aportes + ganancia igualitaria', 'Botón Ejecutar cierre anual (solo sin préstamos activos)']}
            />
        </div>
    );
}

export default CierrePage;
