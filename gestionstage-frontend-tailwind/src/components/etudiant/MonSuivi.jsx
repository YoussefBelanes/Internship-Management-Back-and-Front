import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MonSuivi = ({ etudiantId }) => {
  const [suivis, setSuivis] = useState([]);
  const [stages, setStages] = useState([]);
  const [taches, setTaches] = useState([]);
  const [selectedStageId, setSelectedStageId] = useState('');
  const [selectedTacheId, setSelectedTacheId] = useState('');
  const [dateDepot, setDateDepot] = useState(new Date().toISOString().slice(0, 10));
  const [depot, setDepot] = useState('');
  const [showForm, setShowForm] = useState(false);

  const API = 'http://localhost:8081/api';

  useEffect(() => {
    axios.get(`${API}/suivietapes/etudiant/${etudiantId}`)
      .then(res => setSuivis(res.data))
      .catch(err => console.error('Erreur chargement suivis:', err));

    axios.get(`${API}/stages/etudiant/${etudiantId}`)
      .then(res => {
        const stageData = Array.isArray(res.data) ? res.data : [res.data];
        setStages(stageData);
        if (stageData.length > 0) {
          setSelectedStageId(stageData[0].id);
          const projetId = stageData[0].projet?.id;
          if (projetId) {
            axios.get(`${API}/projets/${projetId}/taches`)
              .then(res => setTaches(res.data))
              .catch(err => console.error('Erreur chargement taches:', err));
          }
        }
      })
      .catch(err => console.error('Erreur chargement stage:', err));
  }, [etudiantId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedStageId || !selectedTacheId || !depot) return alert("Tous les champs sont requis.");

    const dto = {
      commentaireEncadrant: '',
      dateDepot: new Date(dateDepot),
      depot,
      note: 0,
      statut: 'Non_depose',
      stageId: selectedStageId,
      tacheId: selectedTacheId
    };

    try {
      const res = await axios.post(`${API}/suivietapes`, dto);
      setSuivis([...suivis, res.data]);
      setDepot('');
      setSelectedTacheId('');
      setShowForm(false);
    } catch (err) {
      console.error('Erreur ajout suivi:', err);
    }
  };

  return (
    <div style={{ padding: '32px', fontFamily: 'sans-serif', color: '#1f2937' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '16px' }}>
        Mon Suivi
      </h2>

      <button
        onClick={() => setShowForm(!showForm)}
        style={{
          backgroundColor: '#1e3a8a',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '6px',
          marginBottom: '24px',
          fontWeight: '600',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        + Ajouter une suivi
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '24px', backgroundColor: '#f3f4f6', padding: '24px', borderRadius: '10px' }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>Stage :</label>
            <select
              value={selectedStageId}
              onChange={(e) => setSelectedStageId(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            >
              <option value="">-- Choisir un stage --</option>
              {stages.map(stage => (
                <option key={stage.id} value={stage.id}>
                  {stage.projet?.titre || `Stage ${stage.id}`}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>Tâche :</label>
            <select
              value={selectedTacheId}
              onChange={(e) => setSelectedTacheId(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            >
              <option value="">-- Choisir une tâche --</option>
              {taches.map(tache => (
                <option key={tache.id} value={tache.id}>{tache.titre}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>Lien de dépôt (git) :</label>
            <input
              type="url"
              value={depot}
              onChange={(e) => setDepot(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>Date de dépôt :</label>
            <input
              type="date"
              value={dateDepot}
              onChange={(e) => setDateDepot(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            />
          </div>

          <button
            type="submit"
            style={{ backgroundColor: '#1e3a8a', color: '#fff', padding: '8px 16px', borderRadius: '6px', border: 'none' }}
          >
            Soumettre
          </button>
        </form>
      )}

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #d1d5db' }}>
          <thead style={{ backgroundColor: '#1e3a8a', color: '#fff' }}>
            <tr>
              {['Date dépôt', 'Tâche', 'Statut', 'Note', 'Commentaire', 'Lien'].map(header => (
                <th key={header} style={{ padding: '12px', border: '1px solid #d1d5db' }}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {suivis.map(suivi => (
              <tr key={suivi.id} style={{ borderTop: '1px solid #d1d5db', textAlign: 'center' }}>
                <td style={{ padding: '12px' }}>{new Date(suivi.dateDepot).toLocaleDateString()}</td>
                <td style={{ padding: '12px' }}>{suivi.tache?.description || suivi.tache?.titre || '—'}</td>
                <td style={{ padding: '12px' }}>{suivi.statut}</td>
                <td style={{ padding: '12px' }}>{suivi.note ?? 'N/A'}</td>
                <td style={{ padding: '12px' }}>{suivi.commentaireEncadrant ?? '—'}</td>
                <td style={{ padding: '12px' }}>
                  {suivi.depot ? (
                    <a href={suivi.depot} target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', textDecoration: 'underline' }}>
                      Voir
                    </a>
                  ) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MonSuivi;
