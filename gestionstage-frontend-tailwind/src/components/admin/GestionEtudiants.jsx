import React, { useState, useEffect } from "react";
import axios from "axios";

function GestionEtudiants() {
  const [ongletActif, setOngletActif] = useState("liste");
  const [etudiants, setEtudiants] = useState([]);
  const [nouvelEtudiant, setNouvelEtudiant] = useState({
    filiere: "",
    niveau: "",
    utilisateur: {
      nom: "",
      prenom: "",
      email: "",
      motDePasse: "",
    },
    id: null,
  });
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  useEffect(() => {
    fetchEtudiants();
  }, []);

  const fetchEtudiants = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/etudiants");
      setEtudiants(res.data);
    } catch (err) {
      console.error("Erreur de chargement :", err);
    }
  };

  const resetForm = () => {
    setNouvelEtudiant({
      filiere: "",
      niveau: "",
      utilisateur: {
        nom: "",
        prenom: "",
        email: "",
        motDePasse: "",
      },
      id: null,
    });
  };

  const ajouterEtudiant = async () => {
    try {
      await axios.post("http://localhost:8081/api/etudiants", nouvelEtudiant);
      alert("Étudiant ajouté !");
      fetchEtudiants();
      resetForm();
      setOngletActif("liste");
    } catch {
      alert("Erreur ajout étudiant");
    }
  };

  const modifierEtudiant = async () => {
    try {
      await axios.put(
        `http://localhost:8081/api/etudiants/${etudiantAModifier.id}`,
        nouvelEtudiant
      );
      alert("Étudiant modifié !");
      fetchEtudiants();
      resetForm();
      setEtudiantAModifier(null);
      setOngletActif("liste");
    } catch {
      alert("Erreur modification");
    }
  };

  const supprimerEtudiant = async (id) => {
    if (!window.confirm("Supprimer cet étudiant ?")) return;
    try {
      await axios.delete(`http://localhost:8081/api/etudiants/${id}`);
      alert("Étudiant supprimé");
      fetchEtudiants();
    } catch {
      alert("Erreur suppression");
    }
  };

  const handleChange = (field, value, isUserField = false) => {
    if (isUserField) {
      setNouvelEtudiant((prev) => ({
        ...prev,
        utilisateur: {
          ...prev.utilisateur,
          [field]: value,
        },
      }));
    } else {
      setNouvelEtudiant((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const commencerModification = (etudiant) => {
    setEtudiantAModifier(etudiant);
    setNouvelEtudiant({
      id: etudiant.id,
      filiere: etudiant.filiere,
      niveau: etudiant.niveau,
      utilisateur: {
        nom: etudiant.utilisateur.nom,
        prenom: etudiant.utilisateur.prenom,
        email: etudiant.utilisateur.email,
        motDePasse: "",
      },
    });
    setOngletActif("modifier");
  };

  return (
    <div style={{ padding: "24px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <h2 style={{ fontSize: 28, fontWeight: "bold", textAlign: "center", color: "#1e3a8a", marginBottom: 24 }}>
        Gestion des étudiants
      </h2>

      <div style={{ display: "flex", gap: "12px", marginBottom: "24px", justifyContent: "center" }}>
        <button
          onClick={() => {
            setOngletActif("liste");
            resetForm();
            setEtudiantAModifier(null);
          }}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            fontWeight: "600",
            backgroundColor: ongletActif === "liste" ? "#1e3a8a" : "#dbeafe",
            color: ongletActif === "liste" ? "white" : "#1e3a8a",
            border: "none",
            cursor: "pointer",
          }}
        >
          Liste des étudiants
        </button>
        <button
          onClick={() => {
            setOngletActif("ajouter");
            resetForm();
            setEtudiantAModifier(null);
          }}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            fontWeight: "600",
            backgroundColor: ongletActif === "ajouter" ? "#1e3a8a" : "#dbeafe",
            color: ongletActif === "ajouter" ? "white" : "#1e3a8a",
            border: "none",
            cursor: "pointer",
          }}
        >
          Ajouter un étudiant
        </button>
      </div>

      {ongletActif === "liste" && (
        <div style={{ overflowX: "auto", backgroundColor: "white", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#1e3a8a", color: "white", textAlign: "left" }}>
                <th style={{ padding: "12px" }}>Nom</th>
                <th style={{ padding: "12px" }}>Prénom</th>
                <th style={{ padding: "12px" }}>Email</th>
                <th style={{ padding: "12px" }}>Filière</th>
                <th style={{ padding: "12px" }}>Niveau</th>
                <th style={{ padding: "12px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {etudiants.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "24px" }}>
                    Aucun étudiant trouvé.
                  </td>
                </tr>
              ) : (
                etudiants.map((e) => (
                  <tr key={e.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                    <td style={{ padding: "12px" }}>{e.utilisateur.nom}</td>
                    <td style={{ padding: "12px" }}>{e.utilisateur.prenom}</td>
                    <td style={{ padding: "12px" }}>{e.utilisateur.email}</td>
                    <td style={{ padding: "12px" }}>{e.filiere}</td>
                    <td style={{ padding: "12px" }}>{e.niveau}</td>
                    <td style={{ padding: "12px" }}>
                      <button
                        onClick={() => commencerModification(e)}
                        style={{ backgroundColor: "#2563eb", color: "white", padding: "6px 12px", marginRight: "8px", border: "none", borderRadius: "4px", cursor: "pointer" }}
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => supprimerEtudiant(e.id)}
                        style={{ backgroundColor: "#dc2626", color: "white", padding: "6px 12px", border: "none", borderRadius: "4px", cursor: "pointer" }}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {(ongletActif === "ajouter" || ongletActif === "modifier") && (
        <div style={{
          marginTop: "40px",
          maxWidth: "600px",
          marginLeft: "auto",
          marginRight: "auto",
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}>
          <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px" }}>
            {ongletActif === "ajouter" ? "Ajouter un étudiant" : "Modifier l'étudiant"}
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ongletActif === "ajouter" ? ajouterEtudiant() : modifierEtudiant();
            }}
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {["nom", "prenom", "email", "motDePasse"].map((field, i) => (
              <input
                key={i}
                type={field === "email" ? "email" : field === "motDePasse" ? "password" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={nouvelEtudiant.utilisateur[field]}
                onChange={(e) => handleChange(field, e.target.value, true)}
                required={ongletActif === "ajouter" || field !== "motDePasse"}
                style={{ padding: "10px", border: "1px solid #d1d5db", borderRadius: "6px" }}
              />
            ))}
            <select
             value={nouvelEtudiant.filiere}
             onChange={(e) => handleChange("filiere", e.target.value)}
             required
             style={{ padding: "10px", border: "1px solid #d1d5db", borderRadius: "6px" }}
            >
             <option value="">-- Sélectionnez une filière --</option>
             <option value="Informatique">Informatique</option>
             <option value="Génie Civil">Génie Civil</option>
             <option value="Électronique">Électronique</option>
             <option value="Mécanique">Mécanique</option>
            </select>

            <select
             value={nouvelEtudiant.niveau}
             onChange={(e) => handleChange("niveau", e.target.value)}
             required
             style={{ padding: "10px", border: "1px solid #d1d5db", borderRadius: "6px" }}
            >
             <option value="">-- Sélectionnez un niveau --</option>
             <option value="1er année License">1er année License</option>
             <option value="2éme année License">2éme année License</option>
             <option value="3éme année License">3éme année License</option>
             <option value="1er Cycle ingénieur">1er Cycle ingénieur</option>
             <option value="2éme Cycle ingénieur">2éme Cycle ingénieur</option>
             <option value="3éme Cycle ingénieur">3éme Cycle ingénieur</option>
             <option value="1er année Master">1er année Master</option>
             <option value="2éme année Master">2éme année Master</option>
             <option value="3éme année Master">3éme année Master</option>
             </select>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  backgroundColor: "#1e40af",
                  color: "white",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {ongletActif === "ajouter" ? "Ajouter" : "Enregistrer"}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setOngletActif("liste");
                }}
                style={{
                  flex: 1,
                  backgroundColor: "#6b7280",
                  color: "white",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default GestionEtudiants;
