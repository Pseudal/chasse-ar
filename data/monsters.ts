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
 * - image: Chemin vers une image PNG/JPG (optionnel)
 */
export const MONSTERS: MonsterCollection = {
  'QR1': {
    id: 'QR1',
    name: 'Citrouille',
    text: 'Va chercher près de la fontaine !',
    question: 'Combien de bougies ?',
    answer: '3',
    color: 'orange'
    // model: '/models/pumpkin.glb', // Décommentez quand vous ajoutez un modèle
    // image: '/images/pumpkin.png'   // Décommentez quand vous ajoutez une image
  },
  'QR2': {
    id: 'QR2',
    name: 'Fantôme',
    text: 'Direction le grand arbre !',
    question: 'Couleur du banc ?',
    answer: 'rouge',
    color: 'white'
    // model: '/models/ghost.glb',
    // image: '/images/ghost.png'
  },
  'QR3': {
    id: 'QR3',
    name: 'Boss Final',
    text: 'BRAVO ! Tu as gagné !',
    question: null,
    answer: null,
    color: 'purple'
    // model: '/models/boss.glb',
    // image: '/images/boss.png'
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
