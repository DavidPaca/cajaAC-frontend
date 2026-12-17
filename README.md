# cajaAC-frontend

Frontend de **CajaAC** (carpeta `cajaAC-frontend`), caja de ahorro y crédito de 12 meses calendario.
Mismas versiones y estructura que `ligadn-front`: React 18 · Vite 7 · Ant Design 6 · React Router 7 · Axios · SweetAlert2 · lucide-react · DataTables.

Consume la API de `cajaAC-back` (Laravel 10 + Sanctum).

## Puesta en marcha

```bash
copy .env.example .env     # en Linux/Mac: cp .env.example .env
npm install
npm run dev                # http://localhost:5173
```

`.env` (no se sube a git; se crea copiando `.env.example`):

```
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=CajaAC
```

Primero levanta el backend (`php artisan serve` en `cajaAC-back`) e ingresa con el usuario del seeder: `admin@cajaac.test` / `123456789`.

## Estructura

```
src/
  components/layout/admin/   MainLayout, Sidebar (4 módulos), Navbar
  components/ui/             DataTable, LoadingSpinner, PageHeader, PendingModule
  config/menu.js             Menú lateral por módulos
  pages/auth/                LoginPage
  pages/admin/               ciclo/ socios/ prestamos/ finanzas/ + DashboardPage
  routes/AppRouter.jsx       Rutas públicas y admin protegidas por token
  services/                  ApiRest (axios + interceptores) y un servicio por módulo
  utils/                     authHelper, formatters (dinero y fechas)
  Styles/                    StylesAdmin.css, Login.css
```

## Menú (igual que el prototipo CajaPro)

1. Operación y Control: Panel Principal, Ciclo 12 Meses y Cortes
2. Socios y Aportes: Registro de Socios, Aportes Mensuales, Reporte por Socio
3. Préstamos y Cartera: Otorgar y Controlar, Cobro de Cuotas, Tablas de Amortización
4. Finanzas y Cierre: Balance Mensual y Anual, Cierre y Reparto Anual

## Estado

Esqueleto listo: login con Sanctum, rutas protegidas, layout, menú y servicios por endpoint.
Las pantallas del negocio muestran un marcador `PendingModule` con los endpoints que las alimentarán. Se implementan módulo por módulo cuando el backend los exponga (ver `cajaAC-back/docs/PLAN.md`).
# cajaAC-frontend
