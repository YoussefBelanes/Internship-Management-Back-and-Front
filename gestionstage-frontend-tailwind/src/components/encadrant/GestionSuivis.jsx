import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api";

function GestionSuivis({ encadrantId }) {
  const [suivis, setSuivis] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    note: "",
    commentaireEncadrant: "",
    statut: "",
    stageId: null,
    tacheId: null,
  });

  useEffect(() => {
    if (encadrantId) fetchSuivis();
  }, [encadrantId]);

  const fetchSuivis = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/suivietapes/encadrant/${encadrantId}`);
      setSuivis(res.data);
    } catch (err) {
      setMessage({ type: "error", text: "Erreur de chargement des suivis." });
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (suivi) => {
    setEditId(suivi.id);
    setEditData({
      note: suivi.note ?? "",
      commentaireEncadrant: suivi.commentaireEncadrant ?? "",
      statut: suivi.statut ?? "",
      stageId: suivi.stageId,
      tacheId: suivi.tacheId,
    });
    setMessage(null);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditData({
      note: "",
      commentaireEncadrant: "",
      statut: "",
      stageId: null,
      tacheId: null,
    });
  };

  const handleChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  const saveEdit = async () => {
    try {
      await axios.put(`${API_BASE_URL}/suivietapes/${editId}`, editData);
      setMessage({ type: "success", text: "Suivi modifié avec succès." });
    } finally {
      cancelEdit();
      fetchSuivis();
    }
  };

  const supprimerSuivi = async (id) => {
    if (!window.confirm("Confirmer la suppression ?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/suivietapes/${id}`);
      setMessage({ type: "success", text: "Suivi supprimé avec succès." });
      fetchSuivis();
    } catch (err) {
      setMessage({ type: "error", text: "Erreur lors de la suppression." });
    }
  };

  return (
    <div style={{ padding: "24px", backgroundColor: "#f7fafc", minHeight: "100vh" }}>
      <h2 style={{ fontSize: "28px", fontWeight: "bold", textAlign: "center", color: "#1e3a8a", marginBottom: "24px" }}>
        Suivis d'avancement de Stage
      </h2>

      {message && (
        <div
          style={{
            padding: "12px",
            marginBottom: "16px",
            borderRadius: "6px",
            color: message.type === "success" ? "#166534" : "#991b1b",
            backgroundColor: message.type === "success" ? "#dcfce7" : "#fee2e2",
            border: `1px solid ${message.type === "success" ? "#bbf7d0" : "#fecaca"}`,
          }}
        >
          {message.text}
        </div>
      )}

      {loading ? (
        <p style={{ textAlign: "center", color: "#4b5563" }}>Chargement...</p>
      ) : suivis.length === 0 ? (
        <p style={{ textAlign: "center", fontStyle: "italic", color: "#6b7280" }}>Aucun suivi trouvé.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", backgroundColor: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", borderRadius: "6px", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#1e3a8a", color: "#fff" }}>
                <th style={thStyle}>Étudiant</th>
                <th style={thStyle}>Projet</th>
                <th style={thStyle}>Tâche</th>
                <th style={thStyle}>Commentaire</th>
                <th style={thStyle}>Note</th>
                <th style={thStyle}>Statut</th>
                <th style={thStyle}>Dépôt</th>
                <th style={thStyle}>Date d'evaluation</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {suivis.map((s) => (
                <tr key={s.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={tdStyle}>{s.etudiantNom}</td>
                  <td style={tdStyle}>{s.projetTitre}</td>
                  <td style={tdStyle}>{s.tacheTitre}</td>
                  <td style={tdStyle}>
                    {editId === s.id ? (
                      <input
                        style={inputStyle}
                        value={editData.commentaireEncadrant}
                        onChange={(e) => handleChange("commentaireEncadrant", e.target.value)}
                      />
                    ) : (
                      s.commentaireEncadrant || "—"
                    )}
                  </td>
                  <td style={tdStyle}>
                    {editId === s.id ? (
                      <input
                        type="number"
                        min="0"
                        max="20"
                        style={{ ...inputStyle, width: "60px" }}
                        value={editData.note}
                        onChange={(e) => handleChange("note", e.target.value)}
                      />
                    ) : (
                      s.note ?? "—"
                    )}
                  </td>
                  <td style={tdStyle}>
                    {editId === s.id ? (
                      <select
                        style={inputStyle}
                        value={editData.statut}
                        onChange={(e) => handleChange("statut", e.target.value)}
                      >
                        <option value="">-- Choisir --</option>
                        <option value="Depose">Déposé</option>
                        <option value="Corrige">Corrigé</option>
                        <option value="Non_depose">Non déposé</option>
                      </select>
                    ) : (
                      s.statut || "—"
                    )}
                  </td>
                  <td style={tdStyle}>
                    {s.depot ? (
                      <a
                        href={s.depot}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          marginRight: 8,
                          background: "#1e40af",
                          color: "white",
                          padding: "6px 12px",
                          borderRadius: 6,
                          border: "none",
                          cursor: "pointer",
                          textDecoration: "none",
                        }}
                      >
                        Voir
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td style={tdStyle}>{s.dateDepot ? new Date(s.dateDepot).toLocaleDateString() : "—"}</td>
                  <td style={{ ...tdStyle }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {editId === s.id ? (
                        <>
                          <button onClick={saveEdit} style={buttonStyle("#16a34a")}>
                            Enregistrer
                          </button>
                          <button onClick={cancelEdit} style={buttonStyle("#6b7280")}>
                            Annuler
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEdit(s)} style={buttonStyle("#2563eb")}>
                            Modifier
                          </button>
                          <button onClick={() => supprimerSuivi(s.id)} style={buttonStyle("#dc2626")}>
                            Supprimer
                          </button>
                        </>
                      )}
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
}

const thStyle = {
  padding: "12px",
  textAlign: "left",
  fontWeight: "600",
};

const tdStyle = {
  padding: "12px",
  verticalAlign: "top",
};

const inputStyle = {
  width: "100%",
  padding: "8px 12px",
  borderRadius: "4px",
  border: "1px solid #d1d5db",
  boxSizing: "border-box",
};

const buttonStyle = (bgColor) => ({
  backgroundColor: bgColor,
  color: "#fff",
  padding: "6px 12px",
  borderRadius: "4px",
  fontWeight: "600",
  cursor: "pointer",
  border: "none",
});

export default GestionSuivis;
