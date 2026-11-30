
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [categorie, setCategorie] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        const token = localStorage.getItem('token');

        if (!token) {
            navigate('/login');
            return;
        }

        if (!title.trim() || !content.trim() || !categorie) {
            setError('Veuillez remplir tous les champs.');
            return;
        }

        try {
            setLoading(true);

            const res = await api.post('/articles', {
                title,
                content,
                categorie
            });

            setSuccess('Article publié avec succès !');

            console.log('Article créé :', res.data);

            setTimeout(() => {
                navigate('/articles');
            }, 1000);

        } catch (err) {

            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                setError('Session expirée. Veuillez vous reconnecter.');
                setTimeout(() => navigate('/login'), 1500);
            } else {
                setError(
                    err.response?.data?.message ||
                    'Erreur lors de la publication.'
                );
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{
            maxWidth: '650px',
            margin: '30px auto',
            padding: '30px'
        }}>

            <h2>Publier un nouvel article</h2>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: '20px' }}>
                    <label>Titre de l'article</label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Entrez le titre..."
                        required
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '8px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label>Catégorie</label>

                    <select
                        value={categorie}
                        onChange={(e) => setCategorie(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '8px'
                        }}
                    >
                        <option value="">Choisir une catégorie</option>
                        <option value="Architecture">Architecture</option>
                        <option value="Front-End">Front-End</option>
                        <option value="Back-End">Back-End</option>
                    </select>
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label>Contenu</label>

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Écrivez votre article..."
                        rows="6"
                        required
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginTop: '8px',
                            resize: 'vertical'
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
                    {loading ? 'Publication...' : 'Publier l’article'}
                </button>

                <Link
                    to="/articles"
                    style={{ marginLeft: '15px' }}
                >
                    Annuler
                </Link>

            </form>
        </div>
    );
}
