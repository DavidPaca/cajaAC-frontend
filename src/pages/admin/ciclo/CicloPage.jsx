import PageHeader from '../../../components/ui/PageHeader';
import PendingModule from '../../../components/ui/PendingModule';

function CicloPage() {
    return (
        <div>
            <PageHeader
                title="Ciclo de 12 Meses y Fechas de Corte"
                subtitle="Parámetros del calendario anual, ventana de créditos y fechas de corte"
            />
            <PendingModule
                fase="Fase 4"
                endpoints={['GET /ciclo-active', 'GET /ciclo-calendario/{ciclo_id}', 'POST /ciclo-update/{ciclo_id}', 'GET /ciclo-validar-fecha', 'POST /fecha-corte-create']}
                notas={['Parámetros generales: nombre, día de corte, tasa mensual, aporte sugerido, año', 'Calendario reglamentario de 12 meses con plazo máximo de cuotas', 'Validación de una fecha (créditos habilitados o bloqueados)']}
            />
        </div>
    );
}

export default CicloPage;
