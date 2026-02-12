// CreateClient.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateClient = () => {
  // État pour stocker les infos du client
  const [client, setClient] = useState({ nom: '', adresse: '', tel: '' });
  const [error, setError] = useState(null); // pour afficher les erreurs
  const navigate = useNavigate();

  // Fonction pour créer le client
  const handleCreate = async () => {
    try {
      await axios.post('http://localhost:3001/clients', client); // URL du backend 
      navigate('/'); // Retour à la liste des clients
    } catch (err) {
      console.error('Erreur lors de la création du client :', err);
      setError('Impossible de créer le client. Vérifie que le serveur est lancé sur le port 3001.');
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Créer un nouveau client</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <form>
        <div className="mb-3">
          <label className="form-label">Nom du client :</label>
          <input
            type="text"
            className="form-control"
            value={client.nom}
            onChange={(e) => setClient({ ...client, nom: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Adresse :</label>
          <input
            type="text"
            className="form-control"
            value={client.adresse}
            onChange={(e) => setClient({ ...client, adresse: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Téléphone :</label>
          <input
            type="text"
            className="form-control"
            value={client.tel}
            onChange={(e) => setClient({ ...client, tel: e.target.value })}
          />
        </div>

        <button
          type="button"
          className="btn btn-success"
          onClick={handleCreate}
        >
          Créer
        </button>
      </form>
    </div>
  );
};

export default CreateClient;
