import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function SociosPage() {
    return (
        <div>
            <PageHeader
                title="Registro de Socios"
                subtitle="Directorio de socios, ahorro acumulado y elegibilidad crediticia"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /socio', 'POST /socio-create', 'POST /socio-update/{socio_id}', 'POST /socio-delete/{socio_id}']}
                notas={['Formulario: nombre, cédula, aporte mensual, teléfono, correo', 'Tabla con aporte acumulado y estado de préstamo', 'Desactivar socio y ver su reporte']}
            />
        </div>
    );
}

export default SociosPage;
