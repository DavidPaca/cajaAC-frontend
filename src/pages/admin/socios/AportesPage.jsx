import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function AportesPage() {
    return (
        <div>
            <PageHeader
                title="Control de Aportes Mensuales"
                subtitle="Matriz anual de recaudación por socio (Enero – Diciembre)"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /aporte-matriz/{ciclo_id}', 'POST /aporte-create', 'POST /aporte-delete/{aporte_id}']}
                notas={['Registro de aporte: socio, mes, monto, fecha de pago', 'Matriz socio × 12 meses con clic para registrar o revertir', 'Totales por socio y por mes']}
            />
        </div>
    );
}

export default AportesPage;
