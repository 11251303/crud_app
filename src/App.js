// App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
//importation des composants
import ClientList from './components/ClientList';
import CreateClient from './components/CreateClient';
import ClientDetails from './components/ClientDetails';
import UpdateClient from './components/UpdateClient';
const App = () => {
return (
<Router>
<Routes>
<Route path="/" element={<ClientList/>} />
<Route path="/clients/create" element={<CreateClient/>} />
<Route path="/clients/:id" element={<ClientDetails/>} />
<Route path="/clients/:id/update" element={<UpdateClient/>} />
</Routes>
</Router>
);
};
export default App;
