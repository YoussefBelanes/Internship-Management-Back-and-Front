// same imports as before
import React, { useState, useEffect } from "react";
import axios from "axios";

function GestionProjets() {
  // [state & useEffect same as before]

  const [projets, setProjets] = useState([]);
  const [encadrants, setEncadrants] = useState([]);
  const [ongletActif, setOngletActif] = useState("liste");
  const [mode, setMode] = useState("ajouter");
  const [idModifier, setIdModifier] = useState(null);

  const [nouveauProjet, setNouveauProjet] = useState({
    titre: "",
    description: "",
    technologies: "",
    niveau: "",
    encadrant: { id: "" },
    taches: [],
  });

  useEffect(() => {
    fetchProjets();
    fetchEncadrants();
  }, []);

  const fetchProjets = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/projets");
      setProjets(res.data);
    } catch (err) {
      console.error("Erreur chargement projets:", err);
    }
  };

  const fetchEncadrants = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/encadrants");
      setEncadrants(res.data);
    } catch (err) {
      console.error("Erreur chargement encadrants:", err);
    }
  };

  const ajouterTache = () => {
    setNouveauProjet((prev) => ({
      ...prev,
      taches: [
        ...prev.taches,
        { titre: "", description: "", ordre: prev.taches.length + 1 },
      ],
    }));
  };

  const modifierTache = (index, field, value) => {
    const nouvellesTaches = [...nouveauProjet.taches];
    nouvellesTaches[index][field] = value;
    setNouveauProjet({ ...nouveauProjet, taches: nouvellesTaches });
  };

  const supprimerTache = (index) => {
    const taches = [...nouveauProjet.taches];
    taches.splice(index, 1);
    setNouveauProjet({
      ...nouveauProjet,
      taches: taches.map((t, i) => ({ ...t, ordre: i + 1 })),
    });
  };

  const commencerModification = (projet) => {
    setMode("modifier");
    setIdModifier(projet.id);
    setNouveauProjet({
      titre: projet.titre || "",
      description: projet.description || "",
      technologies: projet.technologies || "",
      niveau: projet.niveau || "",
      encadrant: { id: projet.encadrant?.id || "" },
      taches:
        projet.taches?.map((t) => ({
          id: t.id,
          titre: t.titre,
          description: t.description,
          ordre: t.ordre,
        })) || [],
    });
    setOngletActif("ajouter");
  };

  const handleChange = (field, value) => {
    setNouveauProjet((prev) => ({ ...prev, [field]: value }));
  };

  const handleEncadrantChange = (id) => {
    setNouveauProjet((prev) => ({ ...prev, encadrant: { id } }));
  };

  const resetForm = () => {
    setNouveauProjet({
      titre: "",
      description: "",
      technologies: "",
      niveau: "",
      encadrant: { id: "" },
      taches: [],
    });
    setMode("ajouter");
    setIdModifier(null);
    setOngletActif("liste");
  };

  const submitProjet = async (e) => {
    e.preventDefault();
    if (!nouveauProjet.titre || !nouveauProjet.encadrant.id) {
      alert("Titre et encadrant requis");
      return;
    }

    try {
      if (mode === "ajouter") {
        await axios.post("http://localhost:8081/api/projets", nouveauProjet);
        alert("Projet ajouté !");
      } else {
        await axios.put(
          `http://localhost:8081/api/projets/${idModifier}`,
          nouveauProjet
        );
        alert("Projet modifié !");
      }
      resetForm();
      fetchProjets();
    } catch (err) {
      console.error("Erreur sauvegarde:", err);
      alert("Erreur lors de la sauvegarde");
    }
  };

  const supprimerProjet = async (id) => {
    if (!window.confirm("Supprimer ce projet ?")) return;
    try {
      await axios.delete(`http://localhost:8081/api/projets/${id}`);
      fetchProjets();
    } catch (err) {
      console.error("Erreur suppression:", err);
    }
  };

  const trouverEncadrantNomPrenom = (id) => {
    const encadrant = encadrants.find((e) => e.id === id);
    return encadrant
      ? `${encadrant.utilisateur?.nom || ""} ${encadrant.utilisateur?.prenom || ""}`
      : "Non défini";
  };

  return (
    <div style={{ padding: "24px", backgroundColor: "#f3f4f6", minHeight: "100vh" }}>
      <h2 style={{ fontSize: "26px", fontWeight: "bold", textAlign: "center", marginBottom: "24px", color: "#1e3a8a" }}>
        Gestion des Projets
      </h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "24px" }}>
        <button
          onClick={resetForm}
          style={{
            padding: "10px 20px",
            backgroundColor: ongletActif === "liste" ? "#1e3a8a" : "#cbd5e1",
            color: ongletActif === "liste" ? "#fff" : "#1e3a8a",
            border: "none",
            borderRadius: "4px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Liste des projets
        </button>
        <button
          onClick={() => setOngletActif("ajouter")}
          style={{
            padding: "10px 20px",
            backgroundColor: ongletActif === "ajouter" ? "#1e3a8a" : "#cbd5e1",
            color: ongletActif === "ajouter" ? "#fff" : "#1e3a8a",
            border: "none",
            borderRadius: "4px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          {mode === "ajouter" ? "Ajouter un projet" : "Modifier un projet"}
        </button>
      </div>

      {ongletActif === "liste" && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", backgroundColor: "#fff", borderCollapse: "collapse", borderRadius: "6px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <thead>
              <tr style={{ backgroundColor: "#1e3a8a", color: "#fff" }}>
                <th style={{ padding: "12px", textAlign: "left" }}>Titre</th>
                <th style={{ padding: "12px", textAlign: "left" }}>Technologies</th>
                <th style={{ padding: "12px", textAlign: "left" }}>Niveau</th>
                <th style={{ padding: "12px", textAlign: "left" }}>Encadrant</th>
                <th style={{ padding: "12px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projets.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "12px" }}>{p.titre}</td>
                  <td style={{ padding: "12px" }}>{p.technologies}</td>
                  <td style={{ padding: "12px" }}>{p.niveau}</td>
                  <td style={{ padding: "12px" }}>{trouverEncadrantNomPrenom(p.encadrant?.id)}</td>
                  <td style={{ padding: "12px", display: "flex", gap: "8px" }}>
                    <button onClick={() => commencerModification(p)} style={{ ...buttonStylePrimary, padding: "6px 12px" }}>
                      Modifier
                    </button>
                    <button onClick={() => supprimerProjet(p.id)} style={{ ...buttonStyleRed, padding: "6px 12px" }}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
              {projets.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: "16px", textAlign: "center", color: "#6b7280", fontStyle: "italic" }}>
                    Aucun projet trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {ongletActif === "ajouter" && (
        <form onSubmit={submitProjet} style={{ maxWidth: "700px", margin: "0 auto", marginTop: "32px", backgroundColor: "#fff", padding: "24px", borderRadius: "6px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
          <input type="text" placeholder="Titre" value={nouveauProjet.titre} onChange={(e) => handleChange("titre", e.target.value)} required style={inputStyle} />
          <textarea placeholder="Description" value={nouveauProjet.description} onChange={(e) => handleChange("description", e.target.value)} style={{ ...inputStyle, minHeight: "80px" }} />
          <input type="text" placeholder="Technologies" value={nouveauProjet.technologies} onChange={(e) => handleChange("technologies", e.target.value)} style={inputStyle} />
          <select value={nouveauProjet.niveau} onChange={(e) => handleChange("niveau", e.target.value)} required style={inputStyle}>
            <option value="">-- Sélectionner un niveau --</option>
            <option value="Licence">Licence</option>
            <option value="Master">Master</option>
            <option value="Cycle ingénieur">Cycle ingénieur</option>
          </select>
          <select value={nouveauProjet.encadrant.id} onChange={(e) => handleEncadrantChange(e.target.value)} required style={inputStyle}>
            <option value="">-- Sélectionner un encadrant --</option>
            {encadrants.map((e) => (
              <option key={e.id} value={e.id}>
                {e.utilisateur?.nom} {e.utilisateur?.prenom}
              </option>
            ))}
          </select>

          <h3 style={{ fontSize: "18px", fontWeight: "600", marginTop: "16px", marginBottom: "12px", textAlign: "center" }}>Tâches</h3>
          {nouveauProjet.taches.map((t, index) => (
            <div key={index} style={{ backgroundColor: "#f9fafb", padding: "16px", borderRadius: "6px", marginBottom: "12px", border: "1px solid #e5e7eb" }}>
              <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "8px" }}>
                <input type="number" placeholder="Ordre" value={t.ordre} onChange={(e) => modifierTache(index, "ordre", Number(e.target.value))} required style={{ ...inputStyle, width: "80px" }} />
                <input type="text" placeholder="Titre" value={t.titre} onChange={(e) => modifierTache(index, "titre", e.target.value)} required style={{ ...inputStyle, flex: 1 }} />
                <button type="button" onClick={() => supprimerTache(index)} style={buttonStyleRed}>
                  Supprimer
                </button>
              </div>
              <textarea placeholder="Description" value={t.description} onChange={(e) => modifierTache(index, "description", e.target.value)} style={{ ...inputStyle, minHeight: "60px" }} />
            </div>
          ))}

          <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
            <button type="button" onClick={ajouterTache} style={{ ...buttonStyleBlue, padding: "12px 24px", fontSize: "16px" }}>
              Ajouter une tâche
            </button>
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            <button type="submit" style={{ ...buttonStylePrimary, flex: 1, padding: "12px", fontSize: "16px" }}>
              {mode === "ajouter" ? "Enregistrer le projet" : "Mettre à jour"}
            </button>
            <button type="button" onClick={resetForm} style={{ ...buttonStyleGray, flex: 1, padding: "12px", fontSize: "16px" }}>
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

// Reusable styles
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "4px",
  fontSize: "15px",
  boxSizing: "border-box",
};

const buttonBase = {
  borderRadius: "4px",
  fontWeight: "600",
  border: "none",
  cursor: "pointer",
};

const buttonStylePrimary = {
  ...buttonBase,
  backgroundColor: "#2563eb",
  color: "#fff",
};

const buttonStyleGray = {
  ...buttonBase,
  backgroundColor: "#6b7280",
  color: "#fff",
};

const buttonStyleRed = {
  ...buttonBase,
  backgroundColor: "#dc2626",
  color: "#fff",
  padding: "8px 12px",
};

const buttonStyleBlue = {
  ...buttonBase,
  backgroundColor: "#3b82f6",
  color: "#fff",
};

export default GestionProjets;
