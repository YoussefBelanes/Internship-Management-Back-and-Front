import axios from 'axios';
import { useEffect, useState } from 'react';

function ListeUtilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8081/api/utilisateurs')
      .then(res => setUtilisateurs(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Liste des utilisateurs</h2>
      <ul>
        {utilisateurs.map(u => (
          <li key={u.cin}>{u.nom} {u.prenom}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListeUtilisateurs;
