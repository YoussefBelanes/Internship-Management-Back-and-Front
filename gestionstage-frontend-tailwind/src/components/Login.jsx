import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    try {
      const res = await axios.post('http://localhost:8081/api/utilisateurs/login', {
        email,
        motDePasse,
      });

      const { id, utilisateurId, role, nom, prenom, email: emailFromRes } = res.data;

      localStorage.setItem('id', id);
      localStorage.setItem('utilisateurId', utilisateurId);
      localStorage.setItem('role', role);
      localStorage.setItem('nom', nom);
      localStorage.setItem('prenom', prenom);
      localStorage.setItem('email', emailFromRes);

      if (role === 'etudiant') {
        navigate(`/etudiant/${id}`);
      } else if (role === 'encadrant') {
        navigate(`/encadrant/${id}/projets`);
      } else if (role === 'admin') {
        navigate('/admin');
      } else {
        setErreur('Rôle non reconnu');
      }
    } catch (err) {
      setErreur('Email ou mot de passe incorrect');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>Connexion à votre espace</h2>

        {erreur && <div style={styles.error}>{erreur}</div>}

        <div style={styles.formGroup}>
          <label style={styles.label}>Adresse email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="votre.email@exemple.com"
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Mot de passe</label>
          <input
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            required
            placeholder="********"
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          Se connecter
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(to bottom right, #e3f2fd, #bbdefb)',
    padding: '20px',
  },
  form: {
    backgroundColor: '#fff',
    padding: '32px 24px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '400px',
    boxSizing: 'border-box',
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#0d47a1',
    textAlign: 'center',
    marginBottom: '24px',
  },
  formGroup: {
    marginBottom: '18px',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    marginBottom: '6px',
    color: '#0d47a1',
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    fontSize: '14px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#0d47a1',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '15px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    transition: 'background 0.3s ease',
  },
  error: {
    backgroundColor: '#ffcdd2',
    color: '#b71c1c',
    padding: '10px',
    borderRadius: '6px',
    textAlign: 'center',
    marginBottom: '15px',
    fontSize: '14px',
  },
};

export default Login;
