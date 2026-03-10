// frontend/src/services/index.js
// C'EST LA SEULE LIGNE QUE VOUS DEVREZ CHANGER !

// Pour le développement avec des données factices (sans backend)
// export * from './fakeApi';

// Pour la production avec le vrai backend de votre amie
export * from './api';

// Petit truc de pro : utilisez une variable d'environnement !
// Si vous voulez être encore plus pro, vous pouvez faire :
// const useFakeApi = process.env.REACT_APP_USE_FAKE_API === 'true';
// export * from (useFakeApi ? './fakeApi' : './realApi');