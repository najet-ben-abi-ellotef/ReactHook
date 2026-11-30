
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate} from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {

    const { id } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (error) {
        return <p style={{ color: 'red' }}>{error}</p>;
    }

    if (!article) {
        return <p>Article introuvable.</p>;
    }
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
<Link to="/articles">
    ← Retour à la liste
</Link>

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
        </article>
        
    );
}
