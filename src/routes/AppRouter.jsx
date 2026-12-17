import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
/////////// PUBLIC ///////////
import PublicLayout from "../components/layout/publicLayout/PublicLayout";
import LoginPage from "../pages/auth/LoginPage";

/////////// ADMIN ///////////
import MainLayout from "../components/layout/admin/MainLayout";
import DashboardPage from "../pages/admin/DashboardPage";
import CicloPage from "../pages/admin/ciclo/CicloPage";
import SociosPage from "../pages/admin/socios/SociosPage";
import AportesPage from "../pages/admin/socios/AportesPage";
import ReporteSocioPage from "../pages/admin/socios/ReporteSocioPage";
import OtorgarPrestamoPage from "../pages/admin/prestamos/OtorgarPrestamoPage";
import CobroCuotasPage from "../pages/admin/prestamos/CobroCuotasPage";
import AmortizacionPage from "../pages/admin/prestamos/AmortizacionPage";
import BalancePage from "../pages/admin/finanzas/BalancePage";
import CierrePage from "../pages/admin/finanzas/CierrePage";
import { getAuthToken } from "../utils/authHelper";

// Componente para proteger rutas
const ProtectedRoute = ({ children }) => {
    if (!getAuthToken()) {
        return <Navigate to="/Ingresar" replace />;
    }
    return children;
};

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Rutas públicas */}
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<Navigate to="/Ingresar" replace />} />
                    <Route path="Ingresar" element={<LoginPage />} />
                </Route>

                {/* Rutas admin (requieren token) */}
                <Route path="/admin" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                    <Route index element={<Navigate to="dashboard" replace />} />

                    {/* Módulo 1 · Operación y Control */}
                    <Route path="dashboard" element={<DashboardPage />} />
                    <Route path="ciclo" element={<CicloPage />} />

                    {/* Módulo 2 · Socios y Aportes */}
                    <Route path="socios" element={<SociosPage />} />
                    <Route path="aportes" element={<AportesPage />} />
                    <Route path="reporte-socio" element={<ReporteSocioPage />} />

                    {/* Módulo 3 · Préstamos y Cartera */}
                    <Route path="prestamos">
                        <Route path="otorgar" element={<OtorgarPrestamoPage />} />
                        <Route path="cobro" element={<CobroCuotasPage />} />
                        <Route path="amortizacion" element={<AmortizacionPage />} />
                    </Route>

                    {/* Módulo 4 · Finanzas y Cierre */}
                    <Route path="finanzas">
                        <Route path="balance" element={<BalancePage />} />
                        <Route path="cierre" element={<CierrePage />} />
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/Ingresar" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;
