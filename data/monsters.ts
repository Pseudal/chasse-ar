import type { MonsterCollection } from './types'

/**
 * Configuration des monstres pour la chasse aux terreurs
 *
 * Chaque monstre est identifié par un ID unique (QR1, QR2, etc.)
 * et contient :
 * - name: Le nom du monstre
 * - text: L'indice ou le message affiché
 * - question: La question posée au joueur (null si aucune)
 * - answer: La réponse attendue (null si aucune question)
 * - color: Couleur du cube 3D (optionnel)
 * - model: Chemin vers un modèle 3D GLB (optionnel)
 * - scale: Échelle du modèle 3D (optionnel)
 * - positionY: Position verticale du modèle (optionnel)
 */
export const MONSTERS: MonsterCollection = {
  'QR1': {
    id: 'QR1',
    name: 'La Citrouille Maléfique',
    text: 'Tu as trouvé la première créature ! Cherche le prochain indice...',
    hint: 'Justin Bieber l\'a chanté, nos parents l\'ont créé',
    question: null,
    answer: null,
    color: 'orange',
    model: '/models/pumpkin.glb',
    scale: 0.01,
    positionY: -1.5
  },
  'QR2': {
    id: 'QR2',
    name: 'Le Fantôme',
    text: 'Un esprit te guide vers le prochain indice...',
    hint: 'À Koh Lanta la grande épreuve, dans la vie le plus grand soutien',
    question: null,
    answer: null,
    color: 'white',
    model: '/models/Ghost.glb',
    scale: 0.005,
    // positionY: -1.0
  },
  'QR3': {
    id: 'QR3',
    name: 'La Poupée Démoniaque',
    text: 'Elle te fixe avec ses yeux vides... Cherche le prochain indice.',
    hint: 'Là où le café coule et où l\'énergie se réveille chaque matin',
    question: null,
    answer: null,
    color: 'pink',
    model: '/models/brokenDoll.glb',
    scale: 2,
    // positionY: -1.5
  },
  'QR4': {
    id: 'QR4',
    name: 'Kefah - Boss Final',
    text: 'BRAVO ! Tu as vaincu tous les monstres de la nuit ! 🎃',
    question: null,
    answer: null,
    color: 'purple',
    image: '/models/Kefah.png',
    scale: 3.0,
    positionY: 0
  }
}

/**
 * Récupère un monstre par son ID
 * Retourne undefined si le monstre n'existe pas
 */
export function getMonsterById(id: string) {
  return MONSTERS[id]
}

/**
 * Liste tous les IDs de monstres disponibles
 */
export function getAllMonsterIds(): string[] {
  return Object.keys(MONSTERS)
}
