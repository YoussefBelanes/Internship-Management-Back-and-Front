import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api";

function GestionProjets({ encadrantId }) {
  const id = parseInt(encadrantId, 10);

  const [projets, setProjets] = useState([]);
  const [ongletActif, setOngletActif] = useState("liste");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [mode, setMode] = useState("ajouter");
  const [idModifier, setIdModifier] = useState(null);

  const [nouveauProjet, setNouveauProjet] = useState({
    titre: "",
    description: "",
    technologies: "",
    niveau: "",
    encadrant: { id },
    taches: [],
  });

  useEffect(() => {
    if (id) fetchProjets();
  }, [id]);

  const fetchProjets = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/projets/encadrant/${id}`);
      setProjets(res.data);
    } catch (err) {
      console.error("Erreur lors de la récupération des projets", err);
      setError("Erreur lors du chargement des projets");
    } finally {
      setLoading(false);
    }
  };

  const ajouterTache = () => {
    setNouveauProjet((prev) => ({
      ...prev,
      taches: [...prev.taches, { titre: "", description: "", ordre: prev.taches.length + 1 }],
    }));
  };

  const modifierTache = (index, field, value) => {
    const newTaches = [...nouveauProjet.taches];
    newTaches[index][field] = value;
    setNouveauProjet((prev) => ({ ...prev, taches: newTaches }));
  };

  const supprimerTache = (index) => {
    const updated = nouveauProjet.taches
      .filter((_, i) => i !== index)
      .map((t, i) => ({ ...t, ordre: i + 1 }));
    setNouveauProjet((prev) => ({ ...prev, taches: updated }));
  };

  const commencerModification = (projet) => {
    setMode("modifier");
    setIdModifier(projet.id);
    setNouveauProjet({
      titre: projet.titre || "",
      description: projet.description || "",
      technologies: projet.technologies || "",
      niveau: projet.niveau || "",
      encadrant: { id },
      taches: projet.taches || [],
    });
    setOngletActif("ajouter");
  };

  const supprimerProjet = async (projetId) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce projet ?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/projets/${projetId}`);
      fetchProjets();
    } catch (err) {
      console.error("Erreur lors de la suppression du projet", err);
      setError("Échec de la suppression");
    }
  };

  const annuler = () => {
    setNouveauProjet({
      titre: "",
      description: "",
      technologies: "",
      niveau: "",
      encadrant: { id },
      taches: [],
    });
    setMode("ajouter");
    setIdModifier(null);
    setOngletActif("liste");
    setError(null);
  };

  const submitProjet = async (e) => {
    e.preventDefault();
    if (!nouveauProjet.titre) return setError("Le titre est requis");

    setLoading(true);
    try {
      nouveauProjet.encadrant = { id };

      if (mode === "ajouter") {
        await axios.post(`${API_BASE_URL}/projets`, nouveauProjet);
      } else {
        await axios.put(`${API_BASE_URL}/projets/${idModifier}`, nouveauProjet);
      }

      annuler();
      fetchProjets();
    } catch (err) {
      console.error("Erreur:", err);
      setError("Erreur lors de la sauvegarde");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    height: "42px",
    padding: "10px",
    marginBottom: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    boxSizing: "border-box",
  };

  return (
    <div style={{ padding: 24, background: "#f0f4f8", minHeight: "100vh" }}>
      <h2 style={{ fontSize: 28, fontWeight: "bold", textAlign: "center", color: "#1e3a8a", marginBottom: 24 }}>
        Gestion des Projets
      </h2>

      {error && (
        <div style={{ marginBottom: 16, padding: 16, borderRadius: 8, background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5" }}>
          {error}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 24 }}>
        <button
          onClick={annuler}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            fontWeight: "bold",
            backgroundColor: ongletActif === "liste" ? "#1e3a8a" : "#bfdbfe",
            color: ongletActif === "liste" ? "white" : "#1e3a8a",
            border: "none",
            cursor: "pointer",
          }}
        >
          Liste des projets
        </button>
        <button
          onClick={() => setOngletActif("ajouter")}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            fontWeight: "bold",
            backgroundColor: ongletActif === "ajouter" ? "#1e3a8a" : "#bfdbfe",
            color: ongletActif === "ajouter" ? "white" : "#1e3a8a",
            border: "none",
            cursor: "pointer",
          }}
        >
          {mode === "ajouter" ? "Ajouter un projet" : "Modifier un projet"}
        </button>
      </div>

      {ongletActif === "liste" && !loading && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", background: "white", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#1e3a8a", color: "white", textAlign: "left" }}>
                <th style={{ padding: 12 }}>Titre</th>
                <th style={{ padding: 12 }}>Technologies</th>
                <th style={{ padding: 12 }}>Niveau</th>
                <th style={{ padding: 12 }}>Tâches</th>
                <th style={{ padding: 12, textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projets.map((projet) => (
                <tr key={projet.id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ padding: 12 }}>{projet.titre}</td>
                  <td style={{ padding: 12 }}>{projet.technologies}</td>
                  <td style={{ padding: 12 }}>{projet.niveau}</td>
                  <td style={{ padding: 12 }}>
                    <ul style={{ paddingLeft: 16 }}>
                      {projet.taches?.map((t) => (
                        <li key={t.id}>
                          {t.ordre}. {t.titre} - {t.description}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td style={{ padding: 12 }}>
                    <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
                      <button
                        style={{ background: "#2563eb", color: "white", padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer" }}
                        onClick={() => commencerModification(projet)}
                      >
                        Modifier
                      </button>
                      <button
                        style={{ background: "#dc2626", color: "white", padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer" }}
                        onClick={() => supprimerProjet(projet.id)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {projets.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: 16, textAlign: "center", color: "#6b7280", fontStyle: "italic" }}>
                    Aucun projet trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {ongletActif === "ajouter" && (
        <form
          onSubmit={submitProjet}
          style={{
            maxWidth: 800,
            margin: "32px auto",
            background: "white",
            padding: 24,
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <input
            type="text"
            placeholder="Titre"
            value={nouveauProjet.titre}
            onChange={(e) => setNouveauProjet({ ...nouveauProjet, titre: e.target.value })}
            required
            style={inputStyle}
          />

          <textarea
            placeholder="Description"
            value={nouveauProjet.description}
            onChange={(e) => setNouveauProjet({ ...nouveauProjet, description: e.target.value })}
            style={{ ...inputStyle, height: "100px" }}
          />

          <input
            placeholder="Technologies"
            value={nouveauProjet.technologies}
            onChange={(e) => setNouveauProjet({ ...nouveauProjet, technologies: e.target.value })}
            style={inputStyle}
          />

          <select
            value={nouveauProjet.niveau}
            onChange={(e) => setNouveauProjet({ ...nouveauProjet, niveau: e.target.value })}
            required
            style={inputStyle}
          >
            <option value="">-- Sélectionner un niveau --</option>
            <option value="License">License</option>
            <option value="Master">Master</option>
            <option value="Cycle ingénieur">Cycle ingénieur</option>
          </select>

          <h3 style={{ fontSize: 18, marginBottom: 12, textAlign: "center" }}>Tâches</h3>
          {nouveauProjet.taches.map((t, idx) => (
            <div key={idx} style={{ marginBottom: 16, padding: 16, background: "#f9fafb", border: "1px solid #ddd", borderRadius: 6 }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                <input
                  type="number"
                  value={t.ordre}
                  onChange={(e) => modifierTache(idx, "ordre", Number(e.target.value))}
                  required
                  style={{ width: 60, padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
                />
                <input
                  type="text"
                  value={t.titre}
                  onChange={(e) => modifierTache(idx, "titre", e.target.value)}
                  required
                  style={{ flex: 1, padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
                />
              </div>
              <textarea
                value={t.description}
                onChange={(e) => modifierTache(idx, "description", e.target.value)}
                placeholder="Description"
                style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
              />
              <button
                type="button"
                onClick={() => supprimerTache(idx)}
                style={{
                  marginTop: 8,
                  padding: "8px 16px",
                  borderRadius: 6,
                  background: "#dc2626",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Supprimer cette tâche
              </button>
            </div>
          ))}

          <div style={{ textAlign: "center", marginTop: 16 }}>
            <button
              type="button"
              onClick={ajouterTache}
              style={{
                background: "#2563eb",
                color: "white",
                padding: "12px 24px",
                borderRadius: 6,
                border: "none",
                fontSize: 16,
                fontWeight: "bold",
              }}
            >
              Ajouter une tâche
            </button>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 24 }}>
            <button
              type="submit"
              style={{
                background: "#1e3a8a",
                color: "white",
                padding: "12px 24px",
                borderRadius: 6,
                border: "none",
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              {mode === "ajouter" ? "Enregistrer le projet" : "Mettre à jour"}
            </button>
            <button
              type="button"
              onClick={annuler}
              style={{
                background: "#6b7280",
                color: "white",
                padding: "12px 24px",
                borderRadius: 6,
                border: "none",
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default GestionProjets;
