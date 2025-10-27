# 🎃 Chasse aux Terreurs - WebAR

Application WebAR de chasse au trésor Halloween utilisant la réalité augmentée, des QR codes et des énigmes.

## 🚀 Démarrage rapide

```bash
# Installation des dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
```

## 📱 Test sur mobile

L'application nécessite une caméra, donc il faut tester sur mobile :

```bash
# Trouver votre IP locale
ipconfig getifaddr en0  # Mac
ipconfig               # Windows

# Ouvrir sur mobile (même réseau WiFi)
http://[VOTRE_IP]:3000
```

## 🎮 Comment jouer

1. **Page d'accueil** : Cliquez sur "Scanner un QR Code"
2. **Scanner** : Scannez un QR code caché dans le lieu
3. **AR** : Un monstre apparaît en réalité augmentée
4. **Énigme** : Répondez à la question pour continuer
5. **Suivant** : Scannez le prochain QR code

## 🏗️ Stack technique

- **Framework** : Next.js 14 + TypeScript
- **UI** : Shadcn UI + Tailwind CSS
- **3D/AR** : Three.js + React Three Fiber
- **QR Scanner** : html5-qrcode

## 📁 Structure du projet

```
/app
  /page.tsx          # Page d'accueil
  /scan/page.tsx     # Scanner QR
  /ar/page.tsx       # Expérience AR
/components
  /ui/               # Composants Shadcn
/data
  /types.ts          # Types TypeScript
  /monsters.ts       # Données des monstres
/public
  /models/           # Modèles 3D (.glb)
  /images/           # Images des monstres
```

## 📝 Documentation complète

- [STRUCTURE.md](./STRUCTURE.md) - Architecture détaillée du projet
- [GUIDE.md](./GUIDE.md) - Guide pour ajouter du contenu

## 🔨 Build & Deploy

```bash
# Build de production
npm run build

# Déployer sur Vercel
npx vercel
```

## 🎯 QR Codes

Pour créer les QR codes, générez-les avec ces URLs :
- `https://votre-url.vercel.app/ar?id=QR1`
- `https://votre-url.vercel.app/ar?id=QR2`
- `https://votre-url.vercel.app/ar?id=QR3`

Utilisez : https://qr-code-generator.com

## 🐛 Problèmes courants

**Caméra ne fonctionne pas** : Vérifiez les permissions du navigateur

**Build échoue** : Vérifiez que tous les types sont corrects dans `/data/monsters.ts`

**QR code non reconnu** : Assurez-vous que l'URL du QR code correspond au format attendu

## 📄 License

MIT
