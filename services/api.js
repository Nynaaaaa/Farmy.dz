// frontend/src/services/realApi.js
// Ce fichier appelle le vrai backend sur l'ordinateur de votre amie

import axios from 'axios';

// Crée une instance axios avec la configuration de base
const api = axios.create({
  // Remplacez par l'IP ou l'URL ngrok de votre amie
  baseURL: 'http://192.168.1.45:5000/api', // Exemple d'IP locale
  // OU avec ngrok : baseURL: 'https://a1b2c3d4.ngrok.io/api',
  
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 secondes max
});

// Fonction de connexion
export const realLogin = async (email, password) => {
  try {
    const response = await api.post('/login', { email, password });
    
    // La structure de la réponse dépend de ce que votre amie a codé dans son backend
    // Mais en général, c'est quelque chose comme ça :
    return {
      success: true,
      token: response.data.token,
      user: response.data.user
    };
  } catch (error) {
    // Gère les erreurs
    if (error.response) {
      // Le serveur a répondu avec un code d'erreur (400, 401, 500...)
      throw new Error(error.response.data.message || "Erreur de connexion");
    } else if (error.request) {
      // La requête a été faite mais pas de réponse (serveur down, réseau...)
      throw new Error("Impossible de joindre le serveur");
    } else {
      // Autre erreur
      throw new Error("Une erreur est survenue");
    }
  }
};

// Fonction d'inscription
export const realRegister = async (email, password, name) => {
  try {
    const response = await api.post('/register', { email, password, name });
    return {
      success: true,
      message: response.data.message || "Inscription réussie !"
    };
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || "Erreur d'inscription");
    } else {
      throw new Error("Impossible de joindre le serveur");
    }
  }
};