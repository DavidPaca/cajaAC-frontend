import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { MENU_MODULES } from "../../../config/menu";

function Sidebar({ isOpen, toggleSidebar }) {
  const location = useLocation();

  // Lógica para móviles: cerrar sidebar al navegar
  useEffect(() => {
    if (isOpen && window.innerWidth <= 1024) {
      toggleSidebar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <span>Caja AC</span>
        </div>

        <nav className="sidebar-nav" style={{ overflowY: "auto" }}>
          {MENU_MODULES.map((module) => (
            <div key={module.title} style={{ marginBottom: "1rem" }}>
              <p className="nav-section-title">{module.title}</p>

              {module.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
