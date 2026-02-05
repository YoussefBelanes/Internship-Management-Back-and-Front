import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api";

function GestionStages({ encadrantId }) {
  const [ongletActif, setOngletActif] = useState("liste");
  const [stages, setStages] = useState([]);
  const [projets, setProjets] = useState([]);
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formStage, setFormStage] = useState({
    id: null,
    projetId: "",
    etudiantId: "",
    encadrantId: encadrantId || "",
    noteFinale: "",
    typeStage: "",
    dateAffectation: "",
    dateFin: ""
  });

  useEffect(() => {
    if (encadrantId) fetchAllData();
  }, [encadrantId]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [stagesRes, projetsRes, etudiantsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/stages`),
        axios.get(`${API_BASE_URL}/projets/encadrant/${encadrantId}`),
        axios.get(`${API_BASE_URL}/etudiants`)
      ]);
      setStages(stagesRes.data);
      setProjets(projetsRes.data);
      setEtudiants(etudiantsRes.data);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormStage({
      id: null,
      projetId: "",
      etudiantId: "",
      encadrantId: encadrantId || "",
      noteFinale: "",
      typeStage: "",
      dateAffectation: "",
      dateFin: ""
    });
    setOngletActif("liste");
  };

  const handleChange = (field, value) => {
    setFormStage((prev) => ({ ...prev, [field]: value }));
  };

  const isFormValid = () =>
    formStage.projetId && formStage.etudiantId && formStage.encadrantId;

  const ajouterStage = async () => {
    if (!isFormValid()) return;

    try {
      setLoading(true);
      await axios.post(`${API_BASE_URL}/stages`, {
        projet: { id: Number(formStage.projetId) },
        etudiant: { id: Number(formStage.etudiantId) },
        encadrant: { id: Number(encadrantId) },
        noteFinale: formStage.noteFinale ? Number(formStage.noteFinale) : null,
        typeStage: formStage.typeStage || "",
        dateAffectation: formStage.dateAffectation || null,
        dateFin: formStage.dateFin || null
      });
      await fetchAllData();
      resetForm();
    } finally {
      setLoading(false);
    }
  };

  const commencerModification = (stage) => {
    setFormStage({
      id: stage.id,
      projetId: stage.projet?.id?.toString() || "",
      etudiantId: stage.etudiant?.id?.toString() || "",
      encadrantId: encadrantId || "",
      noteFinale: stage.noteFinale?.toString() || "",
      typeStage: stage.typeStage || "",
      dateAffectation: stage.dateAffectation?.split("T")[0] || "",
      dateFin: stage.dateFin?.split("T")[0] || ""
    });
    setOngletActif("modifier");
  };

  const modifierStage = async () => {
    if (!isFormValid()) return;

    try {
      setLoading(true);
      await axios.put(`${API_BASE_URL}/stages/${formStage.id}`, {
        projet: { id: Number(formStage.projetId) },
        etudiant: { id: Number(formStage.etudiantId) },
        encadrant: { id: Number(encadrantId) },
        noteFinale: formStage.noteFinale ? Number(formStage.noteFinale) : null,
        typeStage: formStage.typeStage || "",
        dateAffectation: formStage.dateAffectation || null,
        dateFin: formStage.dateFin || null
      });
      await fetchAllData();
      resetForm();
    } finally {
      setLoading(false);
    }
  };

  const supprimerStage = async (id) => {
    if (!window.confirm("Confirmer la suppression ?")) return;
    try {
      setLoading(true);
      await axios.delete(`${API_BASE_URL}/stages/${id}`);
      await fetchAllData();
    } finally {
      setLoading(false);
    }
  };

  if (!encadrantId) {
    return (
      <div style={{ textAlign: "center", color: "red", fontWeight: "bold", padding: "32px" }}>
        Erreur : identifiant d'encadrant manquant.
      </div>
    );
  }

  return (
    <div style={{ padding: 24, background: "#f0f4f8", minHeight: "100vh" }}>
      <h2 style={{ fontSize: 28, fontWeight: "bold", textAlign: "center", color: "#1e3a8a", marginBottom: 24 }}>
        Gestion des Stages
      </h2>

      <div style={{ display: "flex", gap: 16, marginBottom: 24, justifyContent: "center" }}>
        <button onClick={resetForm} disabled={loading}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            fontWeight: "bold",
            backgroundColor: ongletActif === "liste" ? "#1e3a8a" : "#bfdbfe",
            color: ongletActif === "liste" ? "white" : "#1e3a8a",
            border: "none",
            cursor: "pointer"
          }}>
          Liste des stages
        </button>
        <button onClick={() => { resetForm(); setOngletActif("ajouter"); }} disabled={loading}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            fontWeight: "bold",
            backgroundColor: ongletActif === "ajouter" ? "#1e3a8a" : "#bfdbfe",
            color: ongletActif === "ajouter" ? "white" : "#1e3a8a",
            border: "none",
            cursor: "pointer"
          }}>
          Ajouter un stage
        </button>
      </div>

      {loading && <p style={{ textAlign: "center", color: "#6b7280" }}>Chargement en cours...</p>}

      {ongletActif === "liste" && !loading && (
        stages.length === 0 ? (
          <p style={{ textAlign: "center", fontStyle: "italic", color: "#6b7280" }}>
            Aucun stage trouvé.
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", backgroundColor: "white", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#1e3a8a", color: "white" }}>
                  <th style={{ padding: 12, textAlign: "left" }}>Projet</th>
                  <th style={{ padding: 12, textAlign: "left" }}>Étudiant</th>
                  <th style={{ padding: 12, textAlign: "left" }}>Type</th>
                  <th style={{ padding: 12, textAlign: "left" }}>Note</th>
                  <th style={{ padding: 12, textAlign: "left" }}>Date début</th>
                  <th style={{ padding: 12, textAlign: "left" }}>Date fin</th>
                  <th style={{ padding: 12, textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {stages.map((stage) => (
                  <tr key={stage.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                    <td style={{ padding: 12 }}>{stage.projet?.titre}</td>
                    <td style={{ padding: 12 }}>{stage.etudiant?.utilisateur?.nom} {stage.etudiant?.utilisateur?.prenom}</td>
                    <td style={{ padding: 12 }}>{stage.typeStage || "—"}</td>
                    <td style={{ padding: 12 }}>{stage.noteFinale ?? "—"}</td>
                    <td style={{ padding: 12 }}>{stage.dateAffectation ? new Date(stage.dateAffectation).toLocaleDateString() : "—"}</td>
                    <td style={{ padding: 12 }}>{stage.dateFin ? new Date(stage.dateFin).toLocaleDateString() : "—"}</td>
                    <td style={{ padding: 12 }}>
                      <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                        <button
                          onClick={() => commencerModification(stage)}
                          disabled={loading}
                          style={{ padding: "4px 12px", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}
                        >
                          Modifier
                        </button>
                        <button
                          onClick={() => supprimerStage(stage.id)}
                          disabled={loading}
                          style={{ padding: "4px 12px", backgroundColor: "#dc2626", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}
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
        )
      )}

      {(ongletActif === "ajouter" || ongletActif === "modifier") && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ongletActif === "ajouter" ? ajouterStage() : modifierStage();
          }}
          style={{
            backgroundColor: "white",
            padding: 24,
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            maxWidth: 600,
            margin: "24px auto",
            display: "flex",
            flexDirection: "column",
            gap: 16
          }}
        >
          <select
            value={formStage.projetId}
            onChange={(e) => handleChange("projetId", e.target.value)}
            required
            disabled={loading}
            style={{ padding: 12, borderRadius: 6, border: "1px solid #d1d5db" }}
          >
            <option value="">-- Sélectionner un projet --</option>
            {projets.map((p) => (
              <option key={p.id} value={p.id}>{p.titre}</option>
            ))}
          </select>

          <select
            value={formStage.etudiantId}
            onChange={(e) => handleChange("etudiantId", e.target.value)}
            required
            disabled={loading}
            style={{ padding: 12, borderRadius: 6, border: "1px solid #d1d5db" }}
          >
            <option value="">-- Sélectionner un étudiant --</option>
            {etudiants.map((e) => (
              <option key={e.id} value={e.id}>
                {e.utilisateur?.nom} {e.utilisateur?.prenom}
              </option>
            ))}
          </select>

          <select
            value={formStage.typeStage}
            onChange={(e) => handleChange("typeStage", e.target.value)}
            disabled={loading}
            style={{ padding: 12, borderRadius: 6, border: "1px solid #d1d5db" }}
          >
            <option value="">-- Sélectionner un type de stage --</option>
            <option value="Stage PFE">Stage PFE</option>
            <option value="Stage d'été">Stage d'été</option>
            <option value="Stage d'initiation">Stage d'initiation</option>
            <option value="Stage de perfectionnement">Stage de perfectionnement</option>
          </select>

          <input
            type="number"
            step="0.01"
            min="0"
            max="20"
            placeholder="Note finale"
            value={formStage.noteFinale}
            onChange={(e) => handleChange("noteFinale", e.target.value)}
            disabled={loading}
            style={{ padding: 12, borderRadius: 6, border: "1px solid #d1d5db" }}
          />

          <label> Date d'affectation </label>
          <input
            type="date"
            value={formStage.dateAffectation}
            onChange={(e) => handleChange("dateAffectation", e.target.value)}
            disabled={loading}
            style={{ padding: 12, borderRadius: 6, border: "1px solid #d1d5db" }}
          />

          <label> Date de fin </label>
          <input
            type="date"
            value={formStage.dateFin}
            onChange={(e) => handleChange("dateFin", e.target.value)}
            disabled={loading}
            style={{ padding: 12, borderRadius: 6, border: "1px solid #d1d5db" }}
          />

          <button
            type="submit"
            disabled={loading || !isFormValid()}
            style={{ backgroundColor: "#1e3a8a", color: "white", padding: "10px 0", fontWeight: "bold", border: "none", borderRadius: 6, cursor: "pointer" }}
          >
            {ongletActif === "ajouter" ? "Ajouter" : "Mettre à jour"}
          </button>

          <button
            type="button"
            onClick={resetForm}
            disabled={loading}
            style={{ backgroundColor: "#6b7280", color: "white", padding: "10px 0", fontWeight: "bold", border: "none", borderRadius: 6, cursor: "pointer" }}
          >
            Annuler
          </button>
        </form>
      )}
    </div>
  );
}

export default GestionStages;
