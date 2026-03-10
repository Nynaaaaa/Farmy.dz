// frontend/src/services/fakeApi.js
// Ce fichier simule les réponses du backend pour que vous puissiez coder

// Simulation d'un délai réseau (comme une vraie requête)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Base de données factice pour tester
const fakeUsers = [
  { email: "test@test.com", password: "password123", id: 1, name: "Test User" },
  { email: "admin@test.com", password: "admin123", id: 2, name: "Admin User" }
];

export const fakeLogin = async (email, password) => {
  // Simule le temps de réponse d'un serveur (500ms)
  await delay(500);
  
  // Cherche l'utilisateur dans la "base de données" factice
  const user = fakeUsers.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Simule une réponse réussie du backend
    return {
      success: true,
      token: "fake-jwt-token-" + Date.now(),
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  } else {
    // Simule une erreur
    throw new Error("Email ou mot de passe incorrect");
  }
};

// Vous pouvez aussi simuler d'autres fonctions
export const fakeRegister = async (email, password, name) => {
  await delay(500);
  
  // Vérifie si l'email existe déjà
  if (fakeUsers.some(u => u.email === email)) {
    throw new Error("Cet email est déjà utilisé");
  }
  
  return {
    success: true,
    message: "Inscription réussie !"
  };
};