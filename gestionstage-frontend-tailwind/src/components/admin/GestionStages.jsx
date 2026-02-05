import React, { useState, useEffect } from "react";
import axios from "axios";

function GestionStages() {
  const [stages, setStages] = useState([]);
  const [etudiants, setEtudiants] = useState([]);
  const [projets, setProjets] = useState([]);
  const [encadrants, setEncadrants] = useState([]);

  const [ongletActif, setOngletActif] = useState("liste");
  const [mode, setMode] = useState("ajouter");
  const [idModifier, setIdModifier] = useState(null);

  const [stage, setStage] = useState({
    projet: { id: "" },
    etudiant: { id: "" },
    encadrant: { id: "" },
    noteFinale: "",
    dateAffectation: "",
    typeStage: "",
    dateFin: "",
  });

  useEffect(() => {
    fetchStages();
    fetchEtudiants();
    fetchProjets();
    fetchEncadrants();
  }, []);

  const fetchStages = async () => {
    const res = await axios.get("http://localhost:8081/api/stages");
    setStages(res.data);
  };

  const fetchEtudiants = async () => {
    const res = await axios.get("http://localhost:8081/api/etudiants");
    setEtudiants(res.data);
  };

  const fetchProjets = async () => {
    const res = await axios.get("http://localhost:8081/api/projets");
    setProjets(res.data);
  };

  const fetchEncadrants = async () => {
    const res = await axios.get("http://localhost:8081/api/encadrants");
    setEncadrants(res.data);
  };

  const handleChange = (field, value) => {
    setStage({ ...stage, [field]: value });
  };

  const handleSelectChange = (field, id) => {
    setStage({ ...stage, [field]: { id } });
  };

  const resetForm = () => {
    setStage({
      projet: { id: "" },
      etudiant: { id: "" },
      encadrant: { id: "" },
      noteFinale: "",
      dateAffectation: "",
      typeStage: "",
      dateFin: "",
    });
    setMode("ajouter");
    setIdModifier(null);
    setOngletActif("liste");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mode === "ajouter") {
        await axios.post("http://localhost:8081/api/stages", stage);
        alert("Stage ajouté !");
      } else {
        await axios.put(`http://localhost:8081/api/stages/${idModifier}`, stage);
        alert("Stage modifié !");
      }
      fetchStages();
      resetForm();
    } catch (err) {
      alert("Erreur lors de l'enregistrement du stage");
    }
  };

  const commencerModification = (s) => {
    setMode("modifier");
    setIdModifier(s.id);
    setStage({
      projet: { id: s.projet?.id || "" },
      etudiant: { id: s.etudiant?.id || "" },
      encadrant: { id: s.encadrant?.id || "" },
      noteFinale: s.noteFinale || "",
      dateAffectation: s.dateAffectation || "",
      typeStage: s.typeStage || "",
      dateFin: s.dateFin || "",
    });
    setOngletActif("ajouter");
  };

  const supprimerStage = async (id) => {
    if (!window.confirm("Supprimer ce stage ?")) return;
    await axios.delete(`http://localhost:8081/api/stages/${id}`);
    fetchStages();
  };

  const findUserName = (obj) =>
    obj?.utilisateur ? `${obj.utilisateur.nom} ${obj.utilisateur.prenom}` : "";

  return (
    <div style={{ padding: "24px", backgroundColor: "#f3f4f6", minHeight: "100vh" }}>
      <h2 style={{ fontSize: "26px", fontWeight: "bold", textAlign: "center", marginBottom: "24px", color: "#1e3a8a" }}>
        Gestion des Stages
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
          Liste des stages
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
          {mode === "ajouter" ? "Ajouter un stage" : "Modifier un stage"}
        </button>
      </div>

      {ongletActif === "liste" && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", backgroundColor: "#fff", borderCollapse: "collapse", borderRadius: "6px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <thead>
              <tr style={{ backgroundColor: "#1e3a8a", color: "#fff" }}>
                <th style={thStyle}>Étudiant</th>
                <th style={thStyle}>Projet</th>
                <th style={thStyle}>Encadrant</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Date Affectation</th>
                <th style={thStyle}>Date Fin</th>
                <th style={thStyle}>Note</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stages.map((s) => (
                <tr key={s.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={tdStyle}>{findUserName(s.etudiant)}</td>
                  <td style={tdStyle}>{s.projet?.titre}</td>
                  <td style={tdStyle}>{findUserName(s.encadrant)}</td>
                  <td style={tdStyle}>{s.typeStage}</td>
                  <td style={tdStyle}>{s.dateAffectation}</td>
                  <td style={tdStyle}>{s.dateFin}</td>
                  <td style={tdStyle}>{s.noteFinale}</td>
                  <td style={{ ...tdStyle, display: "flex", gap: "8px" }}>
                    <button onClick={() => commencerModification(s)} style={buttonStylePrimary}>
                      Modifier
                    </button>
                    <button onClick={() => supprimerStage(s.id)} style={buttonStyleRed}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
              {stages.length === 0 && (
                <tr>
                  <td colSpan="8" style={{ padding: "16px", textAlign: "center", color: "#6b7280", fontStyle: "italic" }}>
                    Aucun stage trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {ongletActif === "ajouter" && (
        <form onSubmit={handleSubmit} style={formStyle}>
          <select required value={stage.projet.id} onChange={(e) => handleSelectChange("projet", e.target.value)} style={inputStyle}>
            <option value="">-- Sélectionner un projet --</option>
            {projets.map((p) => (
              <option key={p.id} value={p.id}>{p.titre}</option>
            ))}
          </select>

          <select required value={stage.etudiant.id} onChange={(e) => handleSelectChange("etudiant", e.target.value)} style={inputStyle}>
            <option value="">-- Sélectionner un étudiant --</option>
            {etudiants.map((e) => (
              <option key={e.id} value={e.id}>
                {findUserName(e)}
              </option>
            ))}
          </select>

          <select required value={stage.encadrant.id} onChange={(e) => handleSelectChange("encadrant", e.target.value)} style={inputStyle}>
            <option value="">-- Sélectionner un encadrant --</option>
            {encadrants.map((e) => (
              <option key={e.id} value={e.id}>
                {findUserName(e)}
              </option>
            ))}
          </select>

          <select required value={stage.typeStage} onChange={(e) => handleChange("typeStage", e.target.value)} style={inputStyle}>
            <option value="">-- Sélectionner le type de stage --</option>
            <option value="Stage PFE">Stage PFE</option>
            <option value="Stage d'été">Stage d'été</option>
            <option value="Stage d'initiation">Stage d'initiation</option>
            <option value="Stage de perfectionnement">Stage de perfectionnement</option>
          </select>

          <input type="number" placeholder="Note finale" value={stage.noteFinale} onChange={(e) => handleChange("noteFinale", e.target.value)} style={inputStyle} />

          <label style={labelStyle}>Date d'affectation</label>
          <input type="date" value={stage.dateAffectation} onChange={(e) => handleChange("dateAffectation", e.target.value)} style={inputStyle} />

          <label style={labelStyle}>Date de fin</label>
          <input type="date" value={stage.dateFin} onChange={(e) => handleChange("dateFin", e.target.value)} style={inputStyle} />

          <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
            <button type="submit" style={{ ...buttonStylePrimary, flex: 1 }}>Enregistrer</button>
            <button type="button" onClick={resetForm} style={{ ...buttonStyleGray, flex: 1 }}>Annuler</button>
          </div>
        </form>
      )}
    </div>
  );
}

// Shared Styles
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "4px",
  fontSize: "15px",
  boxSizing: "border-box",
  appearance: "none",
};

const labelStyle = {
  fontSize: "14px",
  fontWeight: "500",
  marginBottom: "4px",
  color: "#1e3a8a",
};

const thStyle = {
  padding: "12px",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px",
};

const formStyle = {
  maxWidth: "700px",
  margin: "0 auto",
  marginTop: "32px",
  backgroundColor: "#fff",
  padding: "24px",
  paddingLeft: "24px",
  paddingRight: "24px",
  borderRadius: "6px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  boxSizing: "border-box",
};

const buttonBase = {
  borderRadius: "4px",
  fontWeight: "600",
  border: "none",
  cursor: "pointer",
  padding: "10px 16px",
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
};

export default GestionStages;
