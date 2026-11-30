
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {

    const [articles, setArticles] = useState([]);
    const [categorieActive, setCategorieActive] = useState('Tous');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Récupération des articles depuis le backend
    useEffect(() => {

        async function fetchArticles() {
            try {
                setLoading(true);
                setError(null);

                const res = await api.get('/articles');

                setArticles(res.data.articles);

            } catch (err) {
                console.error(err);
                setError(
                    'Impossible de contacter le serveur Express.'
                );
            } finally {
                setLoading(false);
            }
        }

        fetchArticles();

    }, []);

    // Filtrage des articles selon la catégorie sélectionnée
    const articlesFiltres = categorieActive === 'Tous'
        ? articles
        : articles.filter(
            article => article.categorie === categorieActive
        );

    if (loading) {
        return <p>Chargement des articles...</p>;
    }

    if (error) {
        return <p style={{ color: 'red' }}>{error}</p>;
    }

    return (
        <div>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
            }}>
                <h2>
                    Catalogue des articles ({articlesFiltres.length})
                </h2>

                <Link to="/nouveau" className="btn-primary">
                    + Nouvel article
                </Link>
            </div>

            {/* Boutons de filtrage */}
            <div style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                marginBottom: '25px'
            }}>

                {['Tous', 'Architecture', 'Front-End', 'Back-End'].map(
                    (categorie) => (
                        <button
                            key={categorie}
                            onClick={() => setCategorieActive(categorie)}
                            style={{
                                padding: '10px 18px',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                backgroundColor:
                                    categorieActive === categorie
                                        ? '#1e3a8a'
                                        : '#e5e7eb',
                                color:
                                    categorieActive === categorie
                                        ? 'white'
                                        : '#333'
                            }}
                        >
                            {categorie}
                        </button>
                    )
                )}

            </div>

            {/* Affichage des articles filtrés */}
            {articlesFiltres.length === 0 ? (
                <p>Aucun article dans cette catégorie.</p>
            ) : (

                <div className="card-grid">

                    {articlesFiltres.map((article) => (

                        <div className="card" key={article._id}>

                            <h3>{article.title}</h3>

                            <p>
                                <strong>Catégorie :</strong>{' '}
                                {article.categorie || 'Non définie'}
                            </p>

                            <p>{article.content}</p>

                            <p>
                                Auteur : {
                                    article.author?.name || 'Inconnu'
                                }
                            </p>

                            <Link to={`/articles/${article._id}`}>
                                Lire le détail →
                            </Link>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}
