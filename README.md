<div align="center">

# 🐣 Le Poussin Observateur

**Un carnet d'observation d'oiseaux, doux et nature, dans ta poche.**

PWA mobile-first pour noter les oiseaux croisés en balade, en rando ou à vélo,
installable sur l'écran d'accueil, utilisable hors ligne, sans compte et sans serveur.

[**🌿 Ouvrir l'application**](https://cloxylol.github.io/le-poussin-observateur/)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-hors%20ligne-608569)

</div>

---

## ✨ Fonctionnalités

| | |
|---|---|
| 🏡 **Accueil** | Nombre d'observations, nombre d'espèces vues, dernière observation, rappel de sauvegarde si besoin, et une petite phrase nature. |
| 🪶 **Observations** | Espèce (suggestions parmi ~120 espèces courantes en France, recherche sans accents, nom scientifique), date et heure, lieu, nombre d'individus, comportement, habitat, notes, **photo** (compressée) et **géolocalisation** en un geste. Création, modification, suppression. |
| 🗺️ **Carte** | Toutes les observations géolocalisées sur une carte OpenStreetMap, filtrable par sortie. |
| 📖 **Espèces** | Chaque espèce vue, son nombre d'observations et la date de première rencontre. |
| 🚲 **Sorties** | Regroupe tes observations par sortie : *ViaRhôna sud*, *Miribel-Jonage*, *Dombes*… |
| ⚙️ **Réglages** | Export et import **JSON** pour sauvegarder tes données, date du dernier export, remise à zéro avec confirmation. |

### 📱 Pensée pour le terrain

- **Hors ligne** : tout fonctionne sans réseau une fois l'app chargée, sauf le fond de carte.
- **Installable** : sur iPhone, *Safari → Partager → Sur l'écran d'accueil*.
- **Privée** : les données restent sur ton appareil (IndexedDB). Rien n'est envoyé nulle part.

> 💡 Les données vivent uniquement dans le navigateur : pense à faire un **export JSON** de temps en temps.

## 🎨 Ambiance

Un esprit de carnet de voyage, avec une palette douce :

| Vert sauge | Beige papier | Bleu rivière | Terracotta |
|:---:|:---:|:---:|:---:|
| ![](https://placehold.co/60x30/608569/608569) | ![](https://placehold.co/60x30/f4ece1/f4ece1) | ![](https://placehold.co/60x30/1d82be/1d82be) | ![](https://placehold.co/60x30/dc6547/dc6547) |

## 🛠️ Stack

- **[Vite](https://vite.dev)** + **[React 19](https://react.dev)** + **TypeScript**
- **[Tailwind CSS 4](https://tailwindcss.com)** pour le style
- **[React Router](https://reactrouter.com)** (hash router, compatible GitHub Pages)
- **[Dexie.js](https://dexie.org)** pour IndexedDB
- **[vite-plugin-pwa](https://vite-pwa-org.netlify.app)** pour le mode installable et hors ligne
- **[Leaflet](https://leafletjs.com)** + **[react-leaflet](https://react-leaflet.js.org)** pour la carte
- **[lucide-react](https://lucide.dev)** pour les icônes, **[date-fns](https://date-fns.org)** pour les dates

## 🚀 Démarrer en local

```bash
git clone https://github.com/Cloxylol/le-poussin-observateur.git
cd le-poussin-observateur
npm install
npm run dev
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Vérification TypeScript + build de production dans `dist/` |
| `npm run preview` | Prévisualise le build |
| `npm test` | Lance les tests (Vitest) |
| `npm run test:watch` | Tests en mode watch |
| `npm run lint` | Lint avec oxlint |
| `npm run deploy` | Build puis publication sur GitHub Pages (`gh-pages`) |

## 🗂️ Structure

Architecture par features, simple et lisible :

```
src/
├── app/            # App, providers, routes
├── components/
│   ├── layout/     # Header, navigation du bas, layout
│   └── ui/         # Boutons, cartes, champs…
├── data/           # Espèces de départ, comportements, habitats
├── db/             # Base Dexie (IndexedDB) et schéma
├── features/
│   ├── home/
│   ├── observations/
│   ├── outings/
│   ├── species/
│   └── settings/   # Export / import JSON
├── hooks/          # useGeolocation, useDebounce
└── lib/            # Dates, ids, validation
```

## 🧾 Modèle de données

- **Observation** : espèce, date, lieu, coordonnées GPS, nombre, comportement, habitat, notes, photo, sortie associée.
- **Sortie** : nom, dates de début et de fin, lieu, notes.
- **Espèce** : nom commun (une liste d'oiseaux courants est préchargée au premier lancement).

---

<div align="center">

Fait avec 💚 pour les balades le nez en l'air.

</div>
