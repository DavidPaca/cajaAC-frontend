import { Banknote, Landmark, Users, HandCoins, TrendingUp } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import PendingModule from '../../components/ui/PendingModule';
import { formatMoney } from '../../utils/formatters';
import '../../Styles/StylesAdmin.css';

// Panel Principal: KPIs del ciclo. Los valores llegarán de GET /panel/{ciclo_id} (Fase 4).
const kpis = [
    { label: 'Saldo líquido en caja', value: 0, icon: Banknote, color: 'green' },
    { label: 'Saldo total (patrimonio)', value: 0, icon: Landmark, color: 'blue' },
    { label: 'División por socio', value: 0, icon: Users, color: 'purple' },
    { label: 'Total en préstamos', value: 0, icon: HandCoins, color: 'orange' },
    { label: 'Intereses recaudados', value: 0, icon: TrendingUp, color: 'green' },
];

function DashboardPage() {
    return (
        <div>
            <PageHeader
                title="Resumen Ejecutivo de la Caja"
                subtitle="Ciclo vigente · ventana de créditos y estado de caja"
            />

            <div className="stats-grid">
                {kpis.map(({ label, value, icon, color }) => {
                    const Icon = icon;
                    return (
                    <div className="stat-card" key={label}>
                        <div className={`stat-card__icon stat-card__icon--${color}`}>
                            <Icon size={22} color="#fff" />
                        </div>
                        <div>
                            <p className="stat-card__label">{label}</p>
                            <p className="stat-card__value" style={{ fontSize: 22 }}>{formatMoney(value)}</p>
                        </div>
                    </div>
                    );
                })}
            </div>

            <PendingModule
                fase="Fase 4"
                endpoints={['GET /panel/{ciclo_id}']}
                notas={[
                    'Flujo mensual Enero–Diciembre (ingresos vs préstamos otorgados)',
                    'Desglose operativo del mes seleccionado',
                    'Préstamos activos y vencimientos',
                    'Estado crediticio por socio (habilitado / bloqueado)',
                ]}
            />
        </div>
    );
}

export default DashboardPage;
