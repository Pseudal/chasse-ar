# 📖 Guide d'utilisation - Ajouter du contenu

Guide pratique pour personnaliser et ajouter du contenu à votre chasse au trésor AR.

## 🎭 Ajouter un nouveau monstre

### 1. Éditer le fichier `/data/monsters.ts`

```typescript
export const MONSTERS: MonsterCollection = {
  // ... monstres existants

  'QR4': {  // Nouvel ID
    id: 'QR4',
    name: 'Sorcière',
    text: 'Trouve le chaudron magique !',
    question: 'Quel est l\'ingrédient secret ?',
    answer: 'oeil de crapaud',
    color: 'green'
  }
}
```

### 2. Générer le QR code

1. Aller sur https://qr-code-generator.com
2. URL : `https://votre-app.vercel.app/ar?id=QR4`
3. Télécharger et imprimer

### 3. C'est tout !

Le monstre apparaîtra automatiquement quand on scanne le QR code.

---

## 🎨 Utiliser un modèle 3D personnalisé

### 1. Trouver ou créer un modèle

**Sources gratuites** :
- [Poly Pizza](https://poly.pizza) - Modèles low-poly
- [Sketchfab](https://sketchfab.com) - Free downloads
- [Quaternius](https://quaternius.com) - Assets gratuits

**Format requis** : `.glb` (GLTF Binary)

### 2. Préparer le modèle

**Taille recommandée** : < 2 MB

**Optimisation** (si nécessaire) :
```bash
# Installer gltf-pipeline
npm install -g gltf-pipeline

# Compresser
gltf-pipeline -i input.glb -o output.glb --draco.compressionLevel 10
```

### 3. Ajouter le modèle au projet

1. **Copier** le fichier `.glb` dans `/public/models/`
   ```
   /public/models/pumpkin.glb
   ```

2. **Référencer** dans `/data/monsters.ts` :
   ```typescript
   'QR1': {
     id: 'QR1',
     name: 'Citrouille',
     text: 'Va chercher près de la fontaine !',
     question: 'Combien de bougies ?',
     answer: '3',
     model: '/models/pumpkin.glb'  // ← Ajouter cette ligne
   }
   ```

3. **Modifier** le composant Monster dans `/app/ar/page.tsx` :

Remplacer le composant `Monster` par :

```typescript
import { useGLTF } from '@react-three/drei'

function Monster({ color = 'orange', model }: { color?: string; model?: string }) {
  // Si un modèle est fourni, l'utiliser
  if (model) {
    const { scene } = useGLTF(model)
    return <primitive object={scene} scale={1.5} position={[0, -1, 0]} />
  }

  // Sinon, afficher un cube coloré
  return (
    <mesh rotation={[0, Math.PI / 4, 0]} position={[0, 0, 0]}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}
```

4. **Passer le modèle au composant** :

Dans `ARContent`, ligne ~67 :
```typescript
<Monster color={monster.color} model={monster.model} />
```

### 4. Tester

```bash
npm run dev
```

Ouvrir `/ar?id=QR1` pour voir le modèle.

---

## 🖼️ Ajouter des images

### 1. Préparer l'image

**Format** : PNG ou JPG
**Taille recommandée** : 512x512 ou 1024x1024
**Poids** : < 500 KB

### 2. Ajouter au projet

1. Copier dans `/public/images/`
   ```
   /public/images/pumpkin.png
   ```

2. Référencer dans `/data/monsters.ts` :
   ```typescript
   'QR1': {
     // ...
     image: '/images/pumpkin.png'
   }
   ```

3. Utiliser dans l'interface :
   ```tsx
   {monster.image && (
     <img src={monster.image} alt={monster.name} className="w-24 h-24" />
   )}
   ```

---

## ✏️ Modifier les dialogues et énigmes

### Structure d'un monstre

```typescript
{
  id: 'QR1',           // ID unique (utilisé dans l'URL)
  name: 'Citrouille',  // Nom affiché en haut
  text: '...',         // Dialogue ou indice
  question: '...',     // Question à poser (null = pas de question)
  answer: '...',       // Réponse attendue (sensible à la casse après trim + lowercase)
  color: 'orange',     // Couleur du cube (optionnel)
  model: '/...',       // Chemin modèle 3D (optionnel)
  image: '/...'        // Chemin image (optionnel)
}
```

### Exemple : Monstre sans question (fin de jeu)

```typescript
'BOSS': {
  id: 'BOSS',
  name: 'Dragon Final',
  text: 'Félicitations ! Tu as vaincu tous les monstres !',
  question: null,  // Pas de question
  answer: null,
  color: 'purple'
}
```

### Exemple : Question à choix multiples

**Astuce** : Utilisez plusieurs réponses acceptées

```typescript
question: 'Quelle couleur ? (rouge/bleu/vert)',
answer: 'rouge'  // Acceptera "rouge", "ROUGE", " rouge "
```

Pour accepter plusieurs réponses, modifier la validation dans `/app/ar/page.tsx` :

```typescript
const checkAnswer = () => {
  const validAnswers = ['rouge', 'red']
  if (validAnswers.includes(userAnswer.toLowerCase().trim())) {
    setIsCorrect(true)
  } else {
    setError(true)
  }
}
```

---

## 🎨 Personnaliser les couleurs

### Modifier le thème global

Éditer `/app/globals.css`, section `:root` :

```css
:root {
  --primary: oklch(0.5 0.2 250);     /* Bleu principal */
  --accent: oklch(0.75 0.15 35);     /* Orange accent */
  --background: oklch(1 0 0);        /* Blanc */
  /* ... */
}
```

### Couleurs des monstres (cubes 3D)

Dans `/data/monsters.ts` :

```typescript
color: 'orange'    // CSS color : nom, hex, rgb, oklch...
color: '#ff6600'
color: 'rgb(255, 102, 0)'
```

**Couleurs Halloween** :
- `'orange'` - Citrouille
- `'white'` - Fantôme
- `'purple'` - Sorcière
- `'green'` - Zombie
- `'black'` - Chauve-souris

---

## 🔧 Modifier le parcours

### Ordre des monstres

L'ordre est défini par les QR codes que vous distribuez. Vous pouvez :

1. Placer QR1 près de l'entrée
2. QR2 dans le jardin
3. QR3 dans la maison
4. etc.

### Branching (plusieurs chemins)

Pour créer des parcours alternatifs :

```typescript
'QR1': {
  text: 'Choisis ton chemin : gauche ou droite ?',
  question: 'Où vas-tu ?',
  // Pas de answer, gérer manuellement la redirection
}
```

Puis ajouter une logique personnalisée dans `/app/ar/page.tsx`.

---

## 🌐 Déployer et générer les QR codes finaux

### 1. Déployer sur Vercel

```bash
git add .
git commit -m "Ajout de nouveaux monstres"
git push

npx vercel
```

### 2. Récupérer l'URL de production

Exemple : `https://chasse-terreurs.vercel.app`

### 3. Générer les QR codes finaux

Pour chaque monstre :

1. URL : `https://chasse-terreurs.vercel.app/ar?id=QR1`
2. Générer sur https://qr-code-generator.com
3. Télécharger en haute résolution
4. Imprimer (recommandé : 10x10 cm minimum)

### 4. Distribuer les QR codes

**Conseils** :
- Plastifier les QR codes pour l'extérieur
- Numéroter au dos (pour vous)
- Tester chaque QR code avant de les cacher
- Prendre des photos des emplacements

---

## 🐛 Debugging

### Le modèle 3D ne s'affiche pas

1. Vérifier le chemin : `/models/fichier.glb` (pas `models/` ni `/public/models/`)
2. Vérifier la console : F12 → Console
3. Tester le chargement : ouvrir `https://votre-app.vercel.app/models/fichier.glb`

### La caméra ne démarre pas

- Vérifier HTTPS (requis sauf sur localhost)
- Autoriser les permissions
- Tester sur un autre navigateur

### Le QR code n'est pas reconnu

- Vérifier le format de l'URL
- S'assurer qu'elle contient `?id=XXX`
- Tester en tapant l'URL manuellement

### Le build échoue

```bash
npm run build
```

Erreurs courantes :
- Typo dans les types TypeScript
- Import manquant
- Modèle 3D trop lourd

---

## 💡 Idées d'amélioration

### Sons d'ambiance

1. Ajouter des fichiers `.mp3` dans `/public/sounds/`
2. Utiliser l'API Audio :
   ```typescript
   const audio = new Audio('/sounds/scream.mp3')
   audio.play()
   ```

### Animations du monstre

Avec `@react-three/drei` :

```typescript
import { useFrame } from '@react-three/fiber'

function Monster() {
  const meshRef = useRef()

  useFrame((state) => {
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.3
  })

  return <mesh ref={meshRef}>...</mesh>
}
```

### Score et chronomètre

Ajouter dans le state :
```typescript
const [score, setScore] = useState(0)
const [startTime] = useState(Date.now())
```

### Partage sur réseaux sociaux

Ajouter un bouton de partage après la victoire.

---

## 📚 Ressources

- [Three.js Docs](https://threejs.org/docs/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Shadcn UI](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Next.js](https://nextjs.org/docs)

---

Besoin d'aide ? Créez une issue sur GitHub ou consultez la documentation Next.js.
