import { Construction } from "lucide-react";
import "../../Styles/StylesAdmin.css";

// Marcador de pantallas aún no implementadas: muestra qué endpoints las alimentarán.
function PendingModule({ fase = "Fase 4", endpoints = [], notas = [] }) {
    return (
        <div className="card">
            <div className="card__header">
                <span className="card__title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Construction size={18} /> Pantalla pendiente de implementar ({fase})
                </span>
            </div>
            <div style={{ padding: 20, color: "#475569", fontSize: 14 }}>
                {endpoints.length > 0 && (
                    <>
                        <p style={{ fontWeight: 600, marginBottom: 8 }}>Endpoints del backend:</p>
                        <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
                            {endpoints.map((e) => <li key={e}><code>{e}</code></li>)}
                        </ul>
                    </>
                )}
                {notas.length > 0 && (
                    <>
                        <p style={{ fontWeight: 600, marginBottom: 8 }}>Debe incluir:</p>
                        <ul style={{ paddingLeft: 20 }}>
                            {notas.map((n) => <li key={n}>{n}</li>)}
                        </ul>
                    </>
                )}
            </div>
        </div>
    );
}

export default PendingModule;
