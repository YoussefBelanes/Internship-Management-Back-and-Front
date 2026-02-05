import React, { useState, useEffect } from "react";
import axios from "axios";

function GestionEncadrants() {
  const [ongletActif, setOngletActif] = useState("liste");
  const [encadrants, setEncadrants] = useState([]);
  const [formEncadrant, setFormEncadrant] = useState({
    id: null,
    specialite: "",
    utilisateur: {
      nom: "",
      prenom: "",
      email: "",
      motDePasse: "",
    },
  });

  useEffect(() => {
    fetchEncadrants();
  }, []);

  const fetchEncadrants = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/encadrants");
      setEncadrants(res.data);
    } catch (error) {
      alert("Erreur de chargement encadrants");
    }
  };

  const handleChange = (field, value, isUserField = false) => {
    if (isUserField) {
      setFormEncadrant((prev) => ({
        ...prev,
        utilisateur: {
          ...prev.utilisateur,
          [field]: value,
        },
      }));
    } else {
      setFormEncadrant((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const resetForm = () => {
    setFormEncadrant({
      id: null,
      specialite: "",
      utilisateur: {
        nom: "",
        prenom: "",
        email: "",
        motDePasse: "",
      },
    });
    setOngletActif("liste");
  };

  const ajouterEncadrant = async () => {
    try {
      await axios.post("http://localhost:8081/api/encadrants", formEncadrant);
      alert("Encadrant ajouté !");
      fetchEncadrants();
      resetForm();
    } catch {
      alert("Erreur lors de l'ajout.");
    }
  };

  const modifierEncadrant = async () => {
    try {
      await axios.put(
        `http://localhost:8081/api/encadrants/${formEncadrant.id}`,
        formEncadrant
      );
      alert("Encadrant modifié !");
      fetchEncadrants();
      resetForm();
    } catch {
      alert("Erreur lors de la modification.");
    }
  };

  const supprimerEncadrant = async (id) => {
    if (!window.confirm("Confirmer la suppression ?")) return;
    try {
      await axios.delete(`http://localhost:8081/api/encadrants/${id}`);
      alert("Encadrant supprimé !");
      fetchEncadrants();
    } catch {
      alert("Erreur lors de la suppression.");
    }
  };

  const commencerModification = (enc) => {
    setFormEncadrant({
      id: enc.id,
      specialite: enc.specialite,
      utilisateur: {
        nom: enc.utilisateur.nom,
        prenom: enc.utilisateur.prenom,
        email: enc.utilisateur.email,
        motDePasse: "",
      },
    });
    setOngletActif("modifier");
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Gestion des Encadrants</h2>

      <div style={styles.tabContainer}>
        <button
          onClick={() => {
            resetForm();
            setOngletActif("liste");
          }}
          style={{
            ...styles.tabButton,
            ...(ongletActif === "liste" ? styles.activeTab : {}),
          }}
        >
          Liste des encadrants
        </button>
        <button
          onClick={() => {
            resetForm();
            setOngletActif("ajouter");
          }}
          style={{
            ...styles.tabButton,
            ...(ongletActif === "ajouter" ? styles.activeTab : {}),
          }}
        >
          Ajouter un encadrant
        </button>
      </div>

      {ongletActif === "liste" && (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Nom</th>
                <th style={styles.th}>Prénom</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Spécialité</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {encadrants.length === 0 ? (
                <tr>
                  <td colSpan="5" style={styles.emptyRow}>
                    Aucun encadrant trouvé.
                  </td>
                </tr>
              ) : (
                encadrants.map((enc) => (
                  <tr key={enc.id}>
                    <td style={styles.td}>{enc.utilisateur.nom}</td>
                    <td style={styles.td}>{enc.utilisateur.prenom}</td>
                    <td style={styles.td}>{enc.utilisateur.email}</td>
                    <td style={styles.td}>{enc.specialite}</td>
                    <td style={styles.td}>
                      <button
                        style={styles.modifyButton}
                        onClick={() => commencerModification(enc)}
                      >
                        Modifier
                      </button>
                      <button
                        style={styles.deleteButton}
                        onClick={() => supprimerEncadrant(enc.id)}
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
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>
            {ongletActif === "ajouter"
              ? "Ajouter un encadrant"
              : "Modifier l'encadrant"}
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ongletActif === "ajouter"
                ? ajouterEncadrant()
                : modifierEncadrant();
            }}
          >
            {["nom", "prenom", "email", "motDePasse"].map((field) => (
              <input
                key={field}
                type={field === "email" ? "email" : field === "motDePasse" ? "password" : "text"}
                placeholder={
                  field === "motDePasse" ? "Mot de passe" : field.charAt(0).toUpperCase() + field.slice(1)
                }
                value={formEncadrant.utilisateur[field]}
                onChange={(e) => handleChange(field, e.target.value, true)}
                required={field !== "motDePasse" || ongletActif === "ajouter"}
                style={styles.input}
              />
            ))}
            <input
              type="text"
              placeholder="Spécialité"
              value={formEncadrant.specialite}
              onChange={(e) => handleChange("specialite", e.target.value)}
              required
              style={styles.input}
            />
            <div style={styles.buttonRow}>
              <button type="submit" style={styles.submitButton}>
                {ongletActif === "ajouter" ? "Ajouter" : "Enregistrer"}
              </button>
              <button type="button" onClick={resetForm} style={styles.cancelButton}>
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    padding: "24px",
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
    fontFamily: "sans-serif",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1e3a8a",
    marginBottom: 24,
  },
  tabContainer: {
    display: "flex",
    gap: 16,
    marginBottom: 24,
    justifyContent: "center",
  },
  tabButton: {
    padding: "10px 20px",
    borderRadius: "6px",
    fontWeight: "600",
    backgroundColor: "#e3f2fd",
    color: "#0d47a1",
    border: "none",
    cursor: "pointer",
  },
  activeTab: {
    backgroundColor: "#0d47a1",
    color: "#fff",
  },
  tableContainer: {
    overflowX: "auto",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  tableHeader: {
    backgroundColor: "#0d47a1",
    color: "#fff",
  },
  th: {
    textAlign: "left",
    padding: "12px",
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #ddd",
  },
  emptyRow: {
    padding: "24px",
    textAlign: "center",
    color: "#666",
  },
  modifyButton: {
    backgroundColor: "#2563eb",
    color: "white",
    padding: "10px 14px",
    border: "none",
    borderRadius: "4px",
    marginRight: "6px",
    cursor: "pointer",
  },
  deleteButton: {
    backgroundColor: "#e53935",
    color: "white",
    padding: "10px 14px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  formCard: {
    marginTop: "40px",
    maxWidth: "600px",
    marginLeft: "auto",
    marginRight: "auto",
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
    boxSizing: "border-box",
  },
  formTitle: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "24px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "20px",
    fontSize: "16px",
    boxSizing: "border-box",
  },
  buttonRow: {
    display: "flex",
    gap: "12px",
    justifyContent: "space-between",
  },
  submitButton: {
    flex: 1,
    backgroundColor: "#0d47a1",
    color: "#fff",
    padding: "14px",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#757575",
    color: "#fff",
    padding: "14px",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default GestionEncadrants;
