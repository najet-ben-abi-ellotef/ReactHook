
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../redux/authSlice';
import api from '../services/api';

export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            // Appel POST vers Express
            const res = await api.post('/users/login', {
                email,
                password
            });

            // Récupération des informations utilisateur
            const user = {
                _id: res.data._id,
                name: res.data.name,
                email: res.data.email,
                role: res.data.role
            };

            // Enregistrement du token et de l'utilisateur dans Redux
            dispatch(loginSuccess({
                token: res.data.token,
                user: user
            }));

            // Redirection après connexion
            navigate('/nouveau');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Erreur lors de la connexion.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{
            maxWidth: '450px',
            margin: '40px auto',
            padding: '30px'
        }}>

            <h2>Connexion</h2>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: '15px' }}>
                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '5px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label>Mot de passe</label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '5px'
                        }}
                    />
                </div>

                {error && (
                    <p style={{ color: 'red' }}>{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                >
                    {loading ? 'Connexion...' : 'Se connecter'}
                </button>

            </form>

            <p style={{ marginTop: '20px' }}>
                Vous n'avez pas encore de compte ?
                {' '}
                <Link to="/register">
                    Créer un compte
                </Link>
            </p>

        </div>
    );
}
