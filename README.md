# KingBurger – Administration

Espace de gestion de KingBurger : produits, catégories et suivi des commandes passées sur la borne. Projet réalisé avec la stack MERN (MongoDB, Express, React, Node.js).

> Projet de formation. L'enseigne et les produits sont fictifs, et le paiement fonctionne en mode test.

## 🌐 Le projet en ligne

| Application | Lien | Code |
|---|---|---|
| Borne client | https://king-burger-client.netlify.app | [king-burger-client](https://github.com/Mohnolog/king-burger-client) |
| Administration | https://king-burger-admin.netlify.app | ce dépôt |
| API | https://king-burger-back-end.onrender.com/api/products | [king-burger-back-end](https://github.com/Mohnolog/king-burger-back-end) |

Le premier chargement peut prendre environ une minute : l'API, hébergée gratuitement, se met en veille quand personne ne l'utilise.

### Visiter avec le compte démo

La page de connexion propose un compte démo : cliquer sur **Remplir avec ces identifiants**, puis se connecter. Il permet de tout consulter, sans rien modifier.

## ✨ Fonctionnalités

- Ajout de produits avec image, liste et suppression
- Création, renommage et suppression des catégories (une catégorie doit être vide pour être supprimée)
- Suivi des commandes : en préparation, prête, récupérée
- Photo de profil
- Accès réservé aux comptes `Admin`, et `Demo` en lecture seule

## 🛠️ Technologies

React 18, Vite, React Router, Axios, React Toastify.

## 🚀 Démarrage en local

Prérequis : Node.js 20, Yarn et le [back-end](https://github.com/Mohnolog/king-burger-back-end) lancé sur le port 3000 avec `npx nodemon index.js`.

```bash
git clone https://github.com/Mohnolog/king-burger-admin.git
cd king-burger-admin
yarn
```

Créer un fichier `.env` à la racine :

```env
VITE_REACT_APP_BASE_URL=http://localhost:3000
```

C'est l'adresse de l'API, sans `/` à la fin. Sans cette variable, l'API en ligne est utilisée.

Lancer l'application :

```bash
yarn dev
```

L'adresse s'affiche dans le terminal : http://localhost:5173, ou http://localhost:5174 si la borne client est déjà lancée. Le back-end n'autorise que ces deux ports en local.

| Commande | Effet |
|---|---|
| `yarn dev` | Lance l'application en développement |
| `yarn build` | Prépare la version de production dans `dist` |
| `yarn preview` | Affiche localement la version de production |
| `yarn lint` | Vérifie le code avec ESLint |

## 🧭 Pages

| Adresse | Page |
|---|---|
| `/login` | Connexion |
| `/` | Accueil |
| `/add` | Ajouter un produit |
| `/list` | Liste des produits |
| `/categories` | Catégories |
| `/orders` | Commandes |

## 📁 Structure

```text
admin
├─ docs             Schéma d'architecture
├─ public           Redirections Netlify
└─ src
   ├─ assets        Logo et icônes
   ├─ components    layout, navbar, sidebar, trainingBanner
   ├─ hooks         Chargement des catégories
   ├─ pages         Add, Categories, Home, List, Login, Orders
   ├─ App.jsx       Routes et contrôle de la connexion
   └─ main.jsx      Point d'entrée
```

![Architecture de l'administration](./docs/schema-architecture.png)
