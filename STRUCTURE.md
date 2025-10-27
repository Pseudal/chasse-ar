# 🏗️ Architecture du projet

Documentation technique de l'architecture de la Chasse aux Terreurs.

## Vue d'ensemble

```
chasse-ar/
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── scan/page.tsx      # Scanner QR code
│   ├── ar/page.tsx        # Expérience AR principale
│   ├── layout.tsx         # Layout racine
│   └── globals.css        # Styles globaux + Tailwind
├── components/
│   └── ui/                # Composants Shadcn UI
│       ├── button.tsx
│       ├── card.tsx
│       └── input.tsx
├── data/                  # Données et configuration
│   ├── types.ts          # Types TypeScript
│   └── monsters.ts       # Configuration des monstres
├── lib/
│   └── utils.ts          # Utilitaires (cn, etc.)
├── public/               # Assets statiques
│   ├── models/          # Modèles 3D (.glb)
│   └── images/          # Images (.png, .jpg)
└── [config files]       # tsconfig, tailwind, etc.
```

## Pages principales

### 1. Page d'accueil (`/app/page.tsx`)

**Rôle** : Point d'entrée de l'application

**Composants** :
- Card Shadcn avec titre et description
- Bouton "Scanner un QR Code" qui redirige vers `/scan`

**Style** : Gradient bleu/blanc, design moderne

---

### 2. Scanner QR (`/app/scan/page.tsx`)

**Rôle** : Scanner les QR codes pour démarrer l'expérience AR

**Technologies** :
- `html5-qrcode` pour le scanner
- Accès caméra via `getUserMedia`

**Flow** :
1. Demande permission caméra
2. Affiche le feed vidéo
3. Scanne le QR code
4. Extrait l'ID du QR code (paramètre `id` de l'URL)
5. Redirige vers `/ar?id=XXX`

**Gestion d'erreurs** :
- Permission refusée
- QR code invalide
- Erreur de scan

---

### 3. Expérience AR (`/app/ar/page.tsx`)

**Rôle** : Page principale avec caméra AR + modèle 3D + énigme

**Architecture** :

```typescript
ARPage (wrapper avec Suspense)
└── ARContent (logique principale)
    ├── Feed caméra (video element)
    ├── Canvas 3D (Three.js)
    │   └── Monster (composant 3D)
    └── UI Overlay
        ├── Card Header (nom + texte)
        └── Card Footer (question/réponse)
```

**État du composant** :
- `showQuestion` : Afficher ou non la question
- `userAnswer` : Réponse de l'utilisateur
- `isCorrect` : Réponse correcte ?
- `error` : Mauvaise réponse ?

**Flow utilisateur** :
1. Caméra démarre en arrière-plan
2. Modèle 3D s'affiche par-dessus
3. Nom et texte du monstre affichés
4. Bouton "Répondre à l'énigme"
5. Input + validation de la réponse
6. Si correct : bouton "Scanner le suivant"
7. Si QR3 (boss final) : bouton "Recommencer"

---

## Système de données

### Types (`/data/types.ts`)

```typescript
interface Monster {
  id: string          // Identifiant unique
  name: string        // Nom affiché
  text: string        // Indice ou dialogue
  question: string | null
  answer: string | null
  model?: string      // Chemin vers .glb
  image?: string      // Chemin vers image
  color?: string      // Couleur du cube par défaut
}
```

### Configuration (`/data/monsters.ts`)

**Export principal** : `MONSTERS` (objet indexé par ID)

**Fonctions utilitaires** :
- `getMonsterById(id)` : Récupère un monstre
- `getAllMonsterIds()` : Liste des IDs disponibles

**Exemple d'utilisation** :
```typescript
import { getMonsterById } from '@/data/monsters'

const monster = getMonsterById('QR1')
console.log(monster.name) // "Citrouille"
```

---

## Composant 3D

### Monster Component

**Localisation** : `app/ar/page.tsx` (fonction `Monster`)

**Props** :
- `color?: string` - Couleur du cube (défaut: 'orange')

**Fonctionnement actuel** :
- Affiche un cube 3D coloré
- Rotation automatique
- Position centrée

**Pour charger un modèle GLB** :
```typescript
import { useGLTF } from '@react-three/drei'

function Monster({ model }: { model?: string }) {
  if (model) {
    const { scene } = useGLTF(model)
    return <primitive object={scene} scale={1.5} />
  }
  // Fallback: cube
  return <mesh>...</mesh>
}
```

---

## Flow de navigation

```
/ (Accueil)
  └─> /scan (Scanner)
        └─> /ar?id=QR1 (Première énigme)
              └─> /scan (Scanner suivant)
                    └─> /ar?id=QR2 (Deuxième énigme)
                          └─> /scan
                                └─> /ar?id=QR3 (Boss final)
                                      └─> / (Recommencer)
```

---

## Gestion de la caméra

**Problème** : `navigator.mediaDevices` n'existe que côté client

**Solution** : Vérification avant utilisation
```typescript
if (typeof window !== 'undefined' && navigator?.mediaDevices?.getUserMedia) {
  // Utiliser la caméra
}
```

**Permissions** :
- HTTPS requis (ou localhost)
- Permission navigateur nécessaire
- Sur iOS : nécessite HTTPS en production

---

## Styling

**Système** : Tailwind CSS + Shadcn UI

**Thème** :
- Primary: Bleu (`oklch(0.5 0.2 250)`)
- Accent: Orange pour Halloween
- Background: Blanc avec gradients

**Composants réutilisables** :
- `Button` : Boutons avec variants (default, outline)
- `Card` : Conteneurs avec header/content
- `Input` : Champs de texte

---

## Build & Production

**Commande** : `npm run build`

**Optimisations Next.js** :
- Static generation pour `/` et `/scan`
- Dynamic rendering pour `/ar` (utilise `useSearchParams`)
- Code splitting automatique
- Image optimization

**Déploiement Vercel** :
- Auto-détection Next.js
- Déploiement automatique sur push
- HTTPS par défaut
- Edge functions

---

## Points d'extension

### Ajouter un nouveau monstre
1. Éditer `/data/monsters.ts`
2. Ajouter un nouvel objet dans `MONSTERS`
3. Générer le QR code correspondant

### Ajouter un modèle 3D
1. Placer le `.glb` dans `/public/models/`
2. Référencer dans `/data/monsters.ts`
3. Modifier le composant `Monster` pour charger le modèle

### Personnaliser l'UI
- Modifier les couleurs dans `/app/globals.css` (variables CSS)
- Ajuster les composants Shadcn dans `/components/ui/`

---

## Technologies & dépendances clés

| Package | Rôle | Documentation |
|---------|------|---------------|
| `next` | Framework React | [docs](https://nextjs.org/docs) |
| `react-three/fiber` | Three.js pour React | [docs](https://docs.pmnd.rs/react-three-fiber) |
| `react-three/drei` | Helpers Three.js | [docs](https://github.com/pmndrs/drei) |
| `html5-qrcode` | Scanner QR | [docs](https://github.com/mebjas/html5-qrcode) |
| `tailwindcss` | CSS utility-first | [docs](https://tailwindcss.com) |
| `shadcn/ui` | Composants UI | [docs](https://ui.shadcn.com) |
