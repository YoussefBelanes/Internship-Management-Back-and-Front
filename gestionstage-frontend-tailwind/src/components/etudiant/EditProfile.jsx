import React, { useState, useEffect } from "react";
import axios from "axios";

const EditProfile = ({ etudiantId }) => {
  const [etudiant, setEtudiant] = useState(null);
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    email: "",
    filiere: "",
    niveau: "",
  });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!etudiantId) {
      setMessage({ type: "error", text: "Erreur : aucun ID étudiant fourni." });
      return;
    }

    axios
      .get(`http://localhost:8081/api/etudiants/${etudiantId}`)
      .then((res) => {
        const data = res.data;
        setEtudiant(data);
        setFormData({
          prenom: data.utilisateur?.prenom || "",
          nom: data.utilisateur?.nom || "",
          email: data.utilisateur?.email || "",
          filiere: data.filiere || "",
          niveau: data.niveau || "",
        });
        setMessage(null);
      })
      .catch((err) => {
        console.error("Erreur lors de la récupération du profil", err);
        setMessage({ type: "error", text: "Impossible de charger le profil." });
      });
  }, [etudiantId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(null);

    const payload = {
      filiere: formData.filiere,
      niveau: formData.niveau,
      utilisateur: {
        prenom: formData.prenom,
        nom: formData.nom,
        email: formData.email,
      },
    };

    axios
      .put(`http://localhost:8081/api/etudiants/${etudiantId}`, payload)
      .then(() => {
        setMessage({ type: "success", text: "Profil mis à jour avec succès !" });
      })
      .catch((err) => {
        console.error("Erreur lors de la mise à jour du profil", err);
        setMessage({ type: "error", text: "Erreur lors de la mise à jour." });
      });
  };

  if (!etudiant && !message)
    return <p style={{ textAlign: 'center', padding: '32px' }}>Chargement du profil...</p>;

  return (
    <div
      style={{
        padding: '24px',
        backgroundColor: '#f3f4f6',
        minHeight: '100vh',
        fontFamily: 'sans-serif',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <div style={{ width: '100%', maxWidth: '480px' }}>
        <h2
          style={{
            fontSize: '24px',
            fontWeight: '600',
            color: '#1e3a8a',
            marginBottom: '24px',
            textAlign: 'center',
          }}
        >
          Modifier mon profil
        </h2>

        {message && (
          <div
            style={{
              marginBottom: '24px',
              padding: '12px 16px',
              borderRadius: '6px',
              border: '1px solid',
              backgroundColor: message.type === 'success' ? '#d1fae5' : '#fee2e2',
              borderColor: message.type === 'success' ? '#6ee7b7' : '#fca5a5',
              color: message.type === 'success' ? '#065f46' : '#991b1b',
            }}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[{ id: 'prenom', label: 'Prénom' },
            { id: 'nom', label: 'Nom' },
            { id: 'email', label: 'Email', type: 'email' },
            { id: 'filiere', label: 'Filière' },
            { id: 'niveau', label: 'Niveau' }].map(({ id, label, type = 'text' }) => (
            <div key={id}>
              <label
                htmlFor={id}
                style={{
                  display: 'block',
                  fontWeight: '600',
                  color: '#1e3a8a',
                  marginBottom: '6px',
                }}
              >
                {label}
              </label>
              <input
                id={id}
                name={id}
                type={type}
                value={formData[id]}
                onChange={handleChange}
                required={id !== 'filiere' && id !== 'niveau'}
                style={{
                  width: '100%',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  padding: '10px 12px',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
            </div>
          ))}

          <button
            type="submit"
            style={{
              width: '100%',
              backgroundColor: '#1e3a8a',
              color: 'white',
              fontWeight: '600',
              padding: '12px 0',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
