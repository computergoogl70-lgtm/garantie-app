# Système de Gestion des Garanties (TCHRI ELECTRO)

Application web permettant d'enregistrer et d'imprimer numériquement des bons de garantie avec ou sans encadrement commercial. Il est divisé en deux parties : Backend (API) et Frontend (Interface utilisateur).

## Prérequis

1. **Node.js** (v14+ recommandé)
2. **XAMPP / WAMP** (Pour exécuter le serveur MySQL en local)

## Installation et Démarrage

### Étape 1 : Configuration de la Base de données (MySQL)

1. Ouvrez XAMPP et démarrez le module **MySQL** (et Apache si phpMyAdmin est nécessaire).
2. Ouvrez un navigateur et allez sur `http://localhost/phpmyadmin`.
3. Cliquez sur "Importer" et téléchargez le fichier situé dans `backend/schema.sql`.
4. Cela créera automatiquement la base de données `warranty_db` et la table `warranties`.

### Étape 2 : Démarrage du Backend (Serveur API)

1. Ouvrez un terminal.
2. Accédez au dossier *backend* :
   ```bash
   cd backend
   ```
3. Installez les dépendances :
   ```bash
   npm install
   ```
4. Démarrez le serveur :
   ```bash
   node server.js
   ```
   *Le serveur écoutera sur le port 5000 (http://localhost:5000).*

### Étape 3 : Démarrage du Frontend (Interface Utilisateur)

1. Ouvrez un second terminal.
2. Accédez au dossier *frontend* :
   ```bash
   cd frontend
   ```
3. Installez les dépendances :
   ```bash
   npm install
   ```
4. Lancez l'application React :
   ```bash
   npm run dev
   ```
5. Une URL sera générée dans votre terminal (ex: `http://localhost:5173`). Ouvrez-la dans votre navigateur.

## Fonctionnalités

- **Dashboard** : Page d'accueil avec navigation rapide.
- **Créer** : Formulaire pour enregistrer une garantie (génération automatique des numéros de reçu et garantie).
- **Rechercher** : Tableau listant les garanties (recherche par nom, produit, ou date).
- **Impression Pixel-Perfect** : Formatage CSS rigoureux reproduisant la structure de la garantie demandée à l'origine.

> **Note à propos de l'Impression :** 
> Pour un rendu optimal lors de l'impression sur le navigateur, assurez-vous d'avoir l'échelle à "Personnalisée 100%" ou "Par défaut" dans la fenêtre de prévisualisation Google Chrome/Edge, le format de page sur "A4", et les marges sur "Aucune" ou "Par défaut".
