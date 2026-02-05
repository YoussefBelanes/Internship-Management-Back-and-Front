import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api";

function GestionProjetsEtudiant() {
  const { id } = useParams();
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjets = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/stages/etudiant/${id}/projets`);
        setProjets(res.data);
      } catch (err) {
        console.error("Erreur récupération projets étudiant", err);
        setError("Erreur lors du chargement des projets.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProjets();
  }, [id]);

  return (
    <div style={{ padding: '24px', backgroundColor: '#f3f4f6', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '24px' }}>
        Mes Projets Affectés
      </h2>

      {error && (
        <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
          {error}
        </div>
      )}

      {loading ? (
        <p style={{ textAlign: 'center', color: '#374151' }}>Chargement des projets...</p>
      ) : projets.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#6b7280', fontStyle: 'italic' }}>Aucun projet affecté.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            backgroundColor: '#ffffff',
            borderCollapse: 'collapse',
            borderRadius: '8px',
            boxShadow: '0 0 8px rgba(0,0,0,0.05)',
            overflow: 'hidden'
          }}>
            <thead>
              <tr style={{ backgroundColor: '#1e3a8a', color: '#ffffff' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Titre</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Description</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Technologies</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Tâches</th>
              </tr>
            </thead>
            <tbody>
              {projets.map((projet) => (
                <tr key={projet.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '12px' }}>{projet.titre}</td>
                  <td style={{ padding: '12px' }}>
                    {projet.description || <em>Pas de description</em>}
                  </td>
                  <td style={{ padding: '12px' }}>
                    {projet.technologies || <em>Non spécifiées</em>}
                  </td>
                  <td style={{ padding: '12px' }}>
                    <ul style={{ listStyleType: 'disc', marginLeft: '20px', paddingLeft: '0', fontSize: '14px', color: '#374151' }}>
                      {projet.taches && projet.taches.length > 0 ? (
                        projet.taches.map((t) => (
                          <li key={t.id}>
                            {t.ordre}. {t.titre} - {t.description}
                          </li>
                        ))
                      ) : (
                        <li style={{ fontStyle: 'italic', color: '#6b7280' }}>Aucune tâche</li>
                      )}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default GestionProjetsEtudiant;
