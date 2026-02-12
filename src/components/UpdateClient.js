// UpdateClient.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const UpdateClient = () => {
  const { id } = useParams(); // récupération id du client à modifier
  const [client, setClient] = useState({ nom: '', adresse: '', tel: '' });
  const [error, setError] = useState(null); // pour gérer les erreurs
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/clients/${id}`);
        setClient(response.data); // récupération infos du client à modifier
      } catch (err) {
        console.error("Erreur lors du chargement du client :", err);
        setError("Impossible de charger le client. Vérifie que JSON Server est lancé sur le port 3001.");
      }
    };
    fetchClient();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault(); // empêche le rechargement de la page
    try {
      await axios.put(`http://localhost:3001/clients/${id}`, client);
      navigate('/'); // retour à la liste
    } catch (err) {
      console.error("Erreur lors de la mise à jour :", err);
      setError("Impossible de mettre à jour le client.");
    }
  };

  if (error) return <div style={{ color: 'red', padding: '20px' }}>{error}</div>;

  return (
    <div className="container mt-5">
      <h1>Mettre à jour le client</h1>
      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="form-label">Nom du client:</label>
          <input
            type="text"
            className="form-control"
            value={client.nom}
            onChange={(e) => setClient({ ...client, nom: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Adresse:</label>
          <input
            type="text"
            className="form-control"
            value={client.adresse}
            onChange={(e) => setClient({ ...client, adresse: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Téléphone:</label>
          <input
            type="text"
            className="form-control"
            value={client.tel}
            onChange={(e) => setClient({ ...client, tel: e.target.value })}
          />
        </div>

        <button type="submit" className="btn btn-success">Mettre à jour</button>
      </form>
    </div>
  );
};

export default UpdateClient;
