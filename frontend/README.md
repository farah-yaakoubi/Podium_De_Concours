🏆 Podium de Concours

Application web permettant de gérer des équipes et de visualiser leur progression dans le cadre d’un concours (Nuit de l’Info).

🚀 Fonctionnalités

Ajouter des équipes

Saisir ou modifier le score d'une équipe

Afficher un podium dynamique trié automatiquement

Interface moderne (React + TailwindCSS possible)

Gestion du state côté frontend (React Hooks)

📁 Structure du projet
Podium-de-concours/
│
├── public/
│   └── index.html
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   └── components/
│        └── Podium.jsx
│
├── package.json
└── README.md

🛠️ Technologies utilisées

React 18

Vite (recommandé pour la vitesse)

CSS ou TailwindCSS

JavaScript ES2023

📦 Installation et lancement (DE A → Z)

Voici toutes les étapes complètes, comme tu l’as demandé.

1️⃣ Installer Node.js

Si pas encore installé → https://nodejs.org

(Versions recommandées : LTS 18 ou 20)

Vérifier :

node -v
npm -v

2️⃣ Créer le projet React avec Vite

Dans votre terminal :

npm create vite@latest podium-de-concours --template react


Puis entrer dans le dossier :

cd podium-de-concours

3️⃣ Installer les dépendances
npm install

4️⃣ Ajouter votre code

Copier vos fichiers :

App.jsx

main.jsx

styles.css

etc.

Dans src/

5️⃣ Lancer le serveur de développement
npm run dev


Une URL apparaît, par exemple :

http://localhost:5173


Ouvrir dans votre navigateur.

6️⃣ Générer la version finale (production)
npm run build


Pour prévisualiser :

npm run preview

📋 Commandes disponibles
Commande	Description
npm install	Installe les dépendances
npm run dev	Lance le projet en mode développement
npm run build	Construit la version finale
npm run preview	Prévisualise la build
🎯 Objectif du projet

Ce projet est conçu pour la Nuit de l’Info, dans le cadre du défi :

Créer une interface moderne permettant de gérer des équipes et de visualiser leur progression sous forme de podium interactif.