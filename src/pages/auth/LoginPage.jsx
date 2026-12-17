import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiRest, { TOKEN_KEY, USER_KEY } from '../../services/ApiRest';
import '../../Styles/Login.css';

const LoginPage = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const response = await apiRest.post('/login', credentials);

            // Guardamos el token con el mismo nombre que usa el interceptor
            localStorage.setItem(TOKEN_KEY, response.data.data.token);
            // Guardamos datos del usuario para mostrar en el Navbar
            localStorage.setItem(USER_KEY, JSON.stringify(response.data.data.user));

            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Error al conectar con el servidor');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h2>Caja de Ahorro y Crédito</h2>
                    <p>Panel Administrativo</p>
                </div>

                {error && <div className="login-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Correo Electrónico</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={credentials.email}
                            onChange={handleChange}
                            placeholder="correo@ejemplo.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={credentials.password}
                            onChange={handleChange}
                            placeholder="********"
                            required
                        />
                    </div>

                    <button type="submit" className="btn-login" disabled={loading}>
                        {loading ? 'Cargando...' : 'Entrar al Sistema'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
