# 🎬 Movie Search App

Application React + Vite qui utilise l’API **OMDB** pour rechercher des films, afficher leurs détails et gérer des favoris.

## 1. Installation

```bash
npm install
npm run dev
```

## 2. Configuration

Créer un fichier `.env` à la racine du projet avec ta clé API OMDB :

```env
VITE_OMDB_API_KEY=ta_clef_api
```

👉 Pour demander une clé gratuite : [http://www.omdbapi.com/apikey.aspx](http://www.omdbapi.com/apikey.aspx)

## 3. Fonctionnalités
- Recherche de films par titre
- Détails d’un film (titre, synopsis, note, année, poster)
- Gestion des favoris (localStorage)
- Thème clair/sombre
