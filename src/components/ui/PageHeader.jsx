import "../../Styles/StylesAdmin.css";

// Cabecera estándar de las páginas admin (título, subtítulo y acciones a la derecha)
function PageHeader({ title, subtitle, children }) {
    return (
        <div className="page-header-container">
            <div className="header-text">
                <h1 className="page-title">{title}</h1>
                {subtitle && <p className="page-subtitle">{subtitle}</p>}
            </div>
            {children && <div className="header-actions">{children}</div>}
        </div>
    );
}

export default PageHeader;
