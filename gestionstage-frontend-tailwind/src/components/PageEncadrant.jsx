import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import GestionProjets from '../components/encadrant/GestionProjets';
import GestionStages from '../components/encadrant/GestionStages';
import GestionSuivis from '../components/encadrant/GestionSuivis';

const PageEncadrant = () => {
  const { id } = useParams();
  const [ongletActif, setOngletActif] = useState('projets');

  const onglets = ['Projets', 'Stages', 'Suivis'];

  const handleLogout = () => {
    window.location.href = 'http://localhost:3000';
  };

  const renderContenu = () => {
    switch (ongletActif) {
      case 'projets':
        return <GestionProjets encadrantId={id} />;
      case 'stages':
        return <GestionStages encadrantId={id} />;
      case 'suivis':
        return <GestionSuivis encadrantId={id} />;
      default:
        return <GestionProjets encadrantId={id} />;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Se déconnecter
        </button>
      </div>

      <h1 style={styles.title}>Dashboard Encadrant</h1>

      <div style={styles.tabContainer}>
        {onglets.map((onglet) => {
          const idOnglet = onglet.toLowerCase();
          const isActive = ongletActif === idOnglet;

          return (
            <button
              key={idOnglet}
              onClick={() => setOngletActif(idOnglet)}
              style={{
                ...styles.tabButton,
                ...(isActive ? styles.activeTab : {}),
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
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
    padding: '40px 20px',
    fontFamily: 'sans-serif',
  },
  topBar: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '10px',
  },
  logoutButton: {
    padding: '8px 16px',
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#0d47a1',
    textAlign: 'center',
    marginBottom: '30px',
  },
  tabContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '25px',
  },
  tabButton: {
    padding: '10px 22px',
    borderRadius: '999px',
    fontWeight: '600',
    backgroundColor: '#e3f2fd',
    color: '#0d47a1',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    transition: 'all 0.2s ease-in-out',
  },
  activeTab: {
    backgroundColor: '#0d47a1',
    color: '#fff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
  },
  panel: {
    maxWidth: '1000px',
    margin: '0 auto',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
  },
};

export default PageEncadrant;
