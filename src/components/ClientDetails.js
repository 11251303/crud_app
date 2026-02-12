import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; // on retire useNavigate car il n’est pas utilisé
import axios from 'axios';

const ClientDetails = () => {
  const { id } = useParams();
  const [client, setClient] = useState({});
  const [error, setError] = useState(null); // ajout pour gérer les erreurs

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/clients/${id}`);
        setClient(response.data);
      } catch (err) {
        console.error('Erreur lors du chargement du client :', err);
        setError('Impossible de charger le client. Vérifie que JSON Server est lancé sur le port 3001.');
      }
    };
    fetchClient();
  }, [id]);

  if (error) {
    return <div style={{ color: 'red', padding: '20px' }}>{error}</div>;
  }

  return (
    <div className="container mt-5">
      <h1>Détails du client</h1>
      <p><strong>Nom du client:</strong> {client.nom}</p>
      <p><strong>Adresse:</strong> {client.adresse}</p>
      <p><strong>Téléphone:</strong> {client.tel}</p>
      <Link to="/"><button className="btn btn-primary">Retour</button></Link>
    </div>
  );
};

export default ClientDetails;
