import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function CobroCuotasPage() {
    return (
        <div>
            <PageHeader
                title="Cobro de Cuotas de Préstamos Activos"
                subtitle="Al cancelar la última cuota el socio queda habilitado para un nuevo crédito"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /cuota-pendientes', 'POST /cuota-cobrar/{cuota_id}']}
                notas={['Un bloque por préstamo activo con progreso (3 / 9 cuotas)', 'Tabla de cuotas con botón Registrar pago', 'Fecha de cobro a registrar']}
            />
        </div>
    );
}

export default CobroCuotasPage;
