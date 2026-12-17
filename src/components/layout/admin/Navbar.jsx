import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiRest, { TOKEN_KEY, USER_KEY } from "../../../services/ApiRest";
import { getLoggedUserInfo } from "../../../utils/authHelper";
import { Menu, Bell, User, Settings, LogOut, ChevronDown } from "lucide-react";

function Navbar({ toggleSidebar }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  /////////// DATOS DEL USUARIO QUE GUARDAMOS EN EL LOGIN ///////////
  const userData = getLoggedUserInfo() || { nombre: 'Admin', cargo: 'Usuario' };

  /////////// MOSTRAR MENU DEL USUARIO ///////////
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  /////////// CERRAR SESIÓN ///////////
  const handleLogout = async () => {
    try {
      // 1. Avisamos a Laravel para revocar el token
      await apiRest.post('/logout');
    } catch (error) {
      console.error("Error al cerrar sesión en el servidor", error);
    } finally {
      // 2. Limpiamos la data local (aunque falle el servidor, el usuario debe salir)
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);

      // 3. Volvemos al login
      navigate('/Ingresar');
    }
  };

  return (
    <header className="admin-navbar">
      {/* Botón para abrir Sidebar en móvil */}
      <button className="nav-menu-btn" onClick={toggleSidebar}>
        <Menu size={24} />
      </button>

      <div className="nav-user-info">
        <button className="nav-icon-btn" style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
          <Bell size={20} />
        </button>

        <div className="user-menu-container" onClick={toggleDropdown}>
          <div className="user-text">
            <span className="user-name">{userData.nombre}</span>
            <span className="user-role">{userData.cargo || userData.rol}</span>
          </div>

          <div className="user-avatar">
            <User size={20} />
          </div>

          <ChevronDown size={16} color="#64748b" style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} />

          <div className={`user-dropdown ${dropdownOpen ? 'show' : ''}`}>
            <div className="dropdown-item">
              <User size={16} />
              <span>Mi Perfil</span>
            </div>
            <div className="dropdown-item">
              <Settings size={16} />
              <span>Configuración</span>
            </div>
            <div className="dropdown-divider"></div>
            <button className="dropdown-item logout" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
