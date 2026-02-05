import React, { useState } from "react";
import GestionEtudiants from "../components/admin/GestionEtudiants";
import GestionEncadrants from "../components/admin/GestionEncadrants";
import GestionProjets from "../components/admin/GestionProjets";
import GestionStages from "../components/admin/GestionStages";

const PageAdmin = () => {
  const [ongletActif, setOngletActif] = useState("etudiants");

  const onglets = ["Étudiants", "Encadrants", "Projets", "Stages"];

  const handleLogout = () => {
    window.location.href = "http://localhost:3000";
  };

  const renderContenu = () => {
    switch (ongletActif) {
      case "etudiants":
        return <GestionEtudiants />;
      case "encadrants":
        return <GestionEncadrants />;
      case "projets":
        return <GestionProjets />;
      case "stages":
        return <GestionStages />;
      default:
        return <GestionEtudiants />;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Se déconnecter
        </button>
      </div>

      <h1 style={styles.title}>Dashboard Administrateur</h1>

      <div style={styles.tabContainer}>
        {onglets.map((onglet) => {
          const id = onglet.toLowerCase();
          const isActive = ongletActif === id;

          return (
            <button
              key={id}
              onClick={() => setOngletActif(id)}
              style={{
                ...styles.tabButton,
                ...(isActive ? styles.tabButtonActive : {}),
              }}
            >
              {onglet}
            </button>
          );
        })}
      </div>

      <div style={styles.panel}>{renderContenu()}</div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f7fafc",
    padding: "40px 20px",
    fontFamily: "sans-serif",
  },
  topBar: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "10px",
  },
  logoutButton: {
    padding: "8px 16px",
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  title: {
    fontSize: "28px",
    textAlign: "center",
    fontWeight: "bold",
    color: "#0d47a1",
    marginBottom: "30px",
  },
  tabContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "25px",
  },
  tabButton: {
    padding: "10px 20px",
    borderRadius: "8px",
    fontWeight: "600",
    backgroundColor: "#e3f2fd",
    color: "#0d47a1",
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
  },
  tabButtonActive: {
    backgroundColor: "#0d47a1",
    color: "white",
  },
  panel: {
    maxWidth: "1000px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "30px",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.08)",
  },
};

export default PageAdmin;
