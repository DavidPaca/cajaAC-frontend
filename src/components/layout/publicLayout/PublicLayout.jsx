import { Outlet } from "react-router-dom";

// CajaAC no tiene sitio público: este layout solo envuelve el login.
function PublicLayout() {
    return (
        <main style={{ width: "100%" }}>
            <Outlet />
        </main>
    );
}

export default PublicLayout;
