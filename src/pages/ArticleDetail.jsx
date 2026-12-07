
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useSelector } from 'react-redux';

export default function ArticleDetail() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // États pour le résumé Gemini
    const [resume, setResume] = useState(null);
    const [loadingResume, setLoadingResume] = useState(false);
    const [resumeError, setResumeError] = useState('');

    const user = useSelector((state) => state.auth.user);

    useEffect(() => {

        async function fetchArticle() {
            try {
                setLoading(true);
                setError(null);

                const res = await api.get(`/articles/${id}`);

                setArticle(res.data);

            } catch (err) {
                console.error(err);
                setError(
                    err.response?.data?.message ||
                    'Impossible de récupérer cet article.'
                );
            } finally {
                setLoading(false);
            }
        }

        fetchArticle();

    }, [id]);

    // Générer un résumé avec Gemini
    const handleResume = async () => {
        try {
            setLoadingResume(true);
            setResumeError('');
            setResume(null);

            const res = await api.post('/ai/summarize', {
              titre: article.title,
              contenu: article.content
});

            setResume(res.data);

        } catch (err) {
            console.error('Erreur résumé Gemini :', err);

            setResumeError(
                err.response?.data?.message ||
                'Erreur lors de la génération du résumé.'
            );
        } finally {
            setLoadingResume(false);
        }
    };

    // Supprimer un article
    const handleDelete = async () => {
        const confirmation = window.confirm(
            'Voulez-vous vraiment supprimer cet article ?'
        );

        if (!confirmation) return;

        try {
            await api.delete(`/articles/${id}`);

            alert('Article supprimé avec succès !');

            navigate('/articles');
        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                'Erreur lors de la suppression.'
            );
        }
    };

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (error) {
        return <p style={{ color: 'red' }}>{error}</p>;
    }

    if (!article) {
        return <p>Article introuvable.</p>;
    }

    return (
        <article className="card">

            <h1>{article.title}</h1>

            <p>{article.content}</p>

            <p>
                Auteur : {article.author?.name || 'Inconnu'}
            </p>

            <Link to="/articles">
                ← Retour à la liste
            </Link>

            {/* Résumé automatique avec Gemini */}
            <div style={{ marginTop: '25px' }}>

                <button
                    onClick={handleResume}
                    disabled={loadingResume}
                    style={{
                        backgroundColor: '#7c3aed',
                        color: 'white',
                        padding: '12px 20px',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: loadingResume ? 'wait' : 'pointer'
                    }}
                >
                    {loadingResume
                        ? 'Génération du résumé...'
                        : '✨ Résumer cet article avec Gemini'}
                </button>

                {resumeError && (
                    <p style={{ color: 'red' }}>
                        {resumeError}
                    </p>
                )}

                {resume && (
                    <div style={{
                        marginTop: '20px',
                        padding: '20px',
                        backgroundColor: '#f3f0ff',
                        borderRadius: '8px'
                    }}>
                        <h3>Résumé généré par Gemini</h3>

                        <ul>
                            {resume.points?.map((point, index) => (
                                <li key={index}>{point}</li>
                            ))}
                        </ul>

                        <p>
                            <strong>Temps de lecture estimé :</strong>{' '}
                            {resume.tempsLecture} minute(s)
                        </p>
                    </div>
                )}

            </div>

            {/* Suppression réservée à l'auteur ou à l'administrateur */}
            {user && (
                (article.author?._id === user._id || user.role === 'admin') && (
                    <button
                        onClick={handleDelete}
                        style={{
                            backgroundColor: '#dc2626',
                            color: 'white',
                            padding: '10px 18px',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            marginLeft: '15px'
                        }}
                    >
                        Supprimer cet article
                    </button>
                )
            )}

        </article>
    );
}
