
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../redux/authSlice';
import api from '../services/api';

export default function Register() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [age, setAge] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        try {
            setLoading(true);

            // Appel POST vers le backend Express
            const res = await api.post('/users/register', {
                name,
                email,
                password,
                ...(age !== '' && { age: Number(age) })
            });

            // Récupération des informations utilisateur
            const user = {
                _id: res.data._id,
                name: res.data.name,
                email: res.data.email,
                role: res.data.role
            };

            // Enregistrement dans Redux
            dispatch(loginSuccess({
                token: res.data.token,
                user: user
            }));

            setSuccess('Inscription réussie !');

            // Redirection après inscription
            setTimeout(() => {
                navigate('/articles');
            }, 1000);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Erreur lors de l'inscription."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{
            maxWidth: '500px',
            margin: '35px auto',
            padding: '30px'
        }}>

            <h2>Créer un compte</h2>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: '15px' }}>
                    <label>Nom complet</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Votre nom"
                        required
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '6px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="exemple@email.com"
                        required
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '6px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Mot de passe</label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 6 caractères"
                        minLength={6}
                        required
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '6px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label>Âge (facultatif)</label>

                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        min="1"
                        placeholder="Votre âge"
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '6px'
                        }}
                    />
                </div>

                {error && (
                    <p style={{ color: 'red' }}>{error}</p>
                )}

                {success && (
                    <p style={{ color: 'green' }}>{success}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                >
                    {loading ? 'Inscription...' : "S'inscrire"}
                </button>

            </form>

            <p style={{ marginTop: '20px' }}>
                Vous avez déjà un compte ?
                {' '}
                <Link to="/login">Se connecter</Link>
            </p>

        </div>
    );
}
