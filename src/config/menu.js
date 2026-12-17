import {
    LayoutDashboard, CalendarRange, Users, Wallet, FileText,
    HandCoins, Receipt, Table2, BarChart3, Lock,
} from "lucide-react";

// Menú lateral: 4 módulos (mismo orden que el prototipo CajaPro)
export const MENU_MODULES = [
    {
        title: "Módulo 1 · Operación y Control",
        items: [
            { to: "/admin/dashboard", label: "Panel Principal", icon: LayoutDashboard },
            { to: "/admin/ciclo", label: "Ciclo 12 Meses y Cortes", icon: CalendarRange },
        ],
    },
    {
        title: "Módulo 2 · Socios y Aportes",
        items: [
            { to: "/admin/socios", label: "Registro de Socios", icon: Users },
            { to: "/admin/aportes", label: "Aportes Mensuales", icon: Wallet },
            { to: "/admin/reporte-socio", label: "Reporte por Socio", icon: FileText },
        ],
    },
    {
        title: "Módulo 3 · Préstamos y Cartera",
        items: [
            { to: "/admin/prestamos/otorgar", label: "Otorgar y Controlar", icon: HandCoins },
            { to: "/admin/prestamos/cobro", label: "Cobro de Cuotas", icon: Receipt },
            { to: "/admin/prestamos/amortizacion", label: "Tablas de Amortización", icon: Table2 },
        ],
    },
    {
        title: "Módulo 4 · Finanzas y Cierre",
        items: [
            { to: "/admin/finanzas/balance", label: "Balance Mensual y Anual", icon: BarChart3 },
            { to: "/admin/finanzas/cierre", label: "Cierre y Reparto Anual", icon: Lock },
        ],
    },
];
