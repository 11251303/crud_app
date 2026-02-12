// ClientList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // on retire redirect et navigate inutilisés
import axios from 'axios';

const ClientList = () => {
  const [clients, setClients] = useState([]);
  const [error, setError] = useState(null); // pour gérer les erreurs

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:3001/clients');
      setClients(response.data); // chargement du résultat de la requête
    } catch (err) {
      console.error("Erreur lors du chargement :", err);
      setError("Impossible de charger les clients. Vérifie que JSON Server est lancé sur le port 3001.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []); // lancer fetchData une seule fois au premier render

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/clients/${id}`);
      fetchData(); // rafraîchir la liste
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
      alert("Impossible de supprimer ce client");
    }
  };

  if (error) return <div style={{ color: 'red', padding: '20px' }}>{error}</div>;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Liste des clients</h1>
      <Link to="/clients/create">
        <button className="btn btn-success mb-3">Ajouter</button>
      </Link>

      <table className="table table-striped" style={{ border: '1px solid black' }}>
        <thead className="table-dark">
          <tr>
            <th>Nom</th>
            <th>Adresse</th>
            <th>Tel</th>
            <th>Opérations</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(client => (
            <tr key={client.id}>
              <td><Link to={`/clients/${client.id}`}>{client.nom}</Link></td>
              <td>{client.adresse}</td>
              <td>{client.tel}</td>
              <td>
                <Link to={`/clients/${client.id}/update`}>
                  <button className="btn btn-warning btn-sm me-2">Modifier</button>
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(client.id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientList;
