import { useState, useEffect } from 'react';
import axios from 'axios';

function AxiosData() {
  const [listeUsers, setListeUsers] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  const chargerUsers = async () => {
    try {
      setChargement(true);
      setErreur(null);

      const response = await axios.get(
        'https://jsonplaceholder.typicode.com/users'
      );

      setListeUsers(response.data);
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  };

  useEffect(() => {
    chargerUsers();
  }, []);

  if (chargement) return <p>Chargement des utilisateurs...</p>;
  if (erreur) return <p>Erreur : {erreur}</p>;

  return (
    <div className="container">
      <h2>Liste des utilisateurs</h2>

      <button onClick={chargerUsers}>Recharger les données</button>

      <ul>
        {listeUsers.map((user) => (
          <li className="card" key={user.id}>
            {user.name} | {user.email} | {user.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AxiosData;