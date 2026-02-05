import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const GestionSuivis = () => {
  const { id } = useParams();
  const [suivis, setSuivis] = useState([]);
  const [stages, setStages] = useState([]);
  const [taches, setTaches] = useState([]);
  const [stageId, setStageId] = useState('');
  const [tacheId, setTacheId] = useState('');
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [dateDepot, setDateDepot] = useState(new Date().toISOString().slice(0, 10));
  const [depot, setDepot] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:8081/api/suivietapes/etudiant/${id}`)
      .then(res => {
        setSuivis(res.data);
        setLoading(false);
      })
      .catch(() => {
        setErreur("Erreur lors du chargement des suivis.");
        setLoading(false);
      });

    axios.get(`http://localhost:8081/api/stages/etudiant/${id}`)
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : [res.data];
        setStages(data);
        if (data.length > 0) setStageId(data[0].id.toString());
      })
      .catch(() => {
        setStages([]);
        setStageId('');
      });
  }, [id]);

  useEffect(() => {
    if (stageId) {
      const selectedStage = stages.find(s => s.id.toString() === stageId);
      const projetId = selectedStage?.projet?.id;
      if (projetId) {
        axios.get(`http://localhost:8081/api/taches/projet/${projetId}`)
          .then(res => setTaches(res.data))
          .catch(() => setTaches([]));
      } else {
        setTaches([]);
      }
    }
  }, [stageId, stages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stageId || !tacheId || !depot.trim()) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const data = {
      tacheId: parseInt(tacheId, 10),
      stageId: parseInt(stageId, 10),
      dateDepot,
      depot: depot.trim(),
      statut: 'Non_depose',
      commentaireEncadrant: '',
      note: 0
    };

    try {
      if (editingId) {
        await axios.put(`http://localhost:8081/api/suivietapes/${editingId}`, data);
        alert("Étape modifiée avec succès !");
      } else {
        await axios.post('http://localhost:8081/api/suivietapes', data);
        alert("Étape ajoutée avec succès !");
      }

      setDepot('');
      setTacheId('');
      setDateDepot(new Date().toISOString().slice(0, 10));
      setShowForm(false);
      setEditingId(null);

      const res = await axios.get(`http://localhost:8081/api/suivietapes/etudiant/${id}`);
      setSuivis(res.data);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la soumission de l'étape.");
    }
  };

  const handleEdit = (suivi) => {
    setEditingId(suivi.id);
    setStageId(suivi.stageId?.toString() || '');
    setDepot(suivi.depot || '');
    setDateDepot(new Date(suivi.dateDepot).toISOString().slice(0, 10));
    setTacheId('');
    setShowForm(true);
  };

  const handleDelete = async (suiviId) => {
    if (!window.confirm("Supprimer cette étape ?")) return;
    try {
      await axios.delete(`http://localhost:8081/api/suivietapes/${suiviId}`);
      setSuivis(suivis.filter(s => s.id !== suiviId));
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression.");
    }
  };

  const fieldStyle = {
    width: '100%',
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', padding: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e3a8a' }}>Suivis d'avancement de Stages</h1>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
          }}
          style={{
            backgroundColor: '#1e3a8a',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '6px',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          + Ajouter une Suivi
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '0 auto 30px auto', backgroundColor: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.05)' }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>Stage :</label>
            <select value={stageId} onChange={e => setStageId(e.target.value)} required style={fieldStyle}>
              <option value="">-- Choisir un stage --</option>
              {stages.map(stage => (
                <option key={stage.id} value={stage.id}>
                  {stage.projet?.titre || `Stage #${stage.id}`}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>Tâche :</label>
            <select value={tacheId} onChange={e => setTacheId(e.target.value)} required style={fieldStyle}>
              <option value="">-- Choisir une tâche --</option>
              {taches.map(tache => (
                <option key={tache.id} value={tache.id}>
                  {tache.description || tache.titre || `Tâche #${tache.id}`}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>Date de dépôt :</label>
            <input type="date" value={dateDepot} onChange={e => setDateDepot(e.target.value)} required style={fieldStyle} />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '6px' }}>Lien du dépôt :</label>
            <input
              type="url"
              value={depot}
              onChange={e => setDepot(e.target.value)}
              required
              placeholder="https://exemple.com/mon-depot"
              style={fieldStyle}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <button
              type="submit"
              style={{
                backgroundColor: '#2563eb',
                color: '#fff',
                padding: '10px 24px',
                borderRadius: '6px',
                border: 'none',
                minWidth: '120px'
              }}
            >
              {editingId ? 'Modifier' : 'Soumettre'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              style={{
                backgroundColor: '#6b7280',
                color: '#fff',
                padding: '10px 24px',
                borderRadius: '6px',
                border: 'none',
                minWidth: '120px'
              }}
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {erreur && <p style={{ color: '#dc2626', fontWeight: '600', textAlign: 'center' }}>{erreur}</p>}

      {loading ? (
        <p style={{ textAlign: 'center' }}>Chargement...</p>
      ) : suivis.length === 0 ? (
        <p style={{ textAlign: 'center' }}>Aucune tâche suivie trouvée.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', border: '1px solid #e5e7eb' }}>
            <thead style={{ backgroundColor: '#1e3a8a', color: '#ffffff' }}>
              <tr>
                {['Tâche', 'Date Dépôt', 'Note', 'Statut', 'Commentaire', 'Dépôt', 'Actions'].map((label) => (
                  <th key={label} style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {suivis.map(suivi => (
                <tr key={suivi.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '12px' }}>{suivi.tacheTitre || '-'}</td>
                  <td style={{ padding: '12px' }}>{suivi.dateDepot}</td>
                  <td style={{ padding: '12px' }}>{suivi.note ?? 'N/A'}</td>
                  <td style={{ padding: '12px' }}>{suivi.statut}</td>
                  <td style={{ padding: '12px' }}>{suivi.commentaireEncadrant ?? ''}</td>
                  <td style={{ padding: '12px' }}>
                    {suivi.depot ? (
                      <a href={suivi.depot} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'underline' }}>
                        Voir
                      </a>
                    ) : 'Aucun'}
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => handleEdit(suivi)}
                        style={{ background: "#2563eb", color: "white", padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer" }}
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(suivi.id)}
                        style={{ background: "#dc2626", color: "white", padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer" }}
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default GestionSuivis;
