/**
 * Types pour l'application Chasse aux Terreurs
 */

/**
 * Type représentant un monstre dans le jeu
 */
export interface Monster {
  /** Identifiant unique du monstre (ex: 'QR1', 'QR2') */
  id: string

  /** Nom du monstre affiché à l'utilisateur */
  name: string

  /** Texte d'indice ou de dialogue du monstre */
  text: string

  /** Question posée au joueur (null si pas de question) */
  question: string | null

  /** Réponse attendue (null si pas de question) */
  answer: string | null

  /** Chemin vers le modèle 3D (optionnel) */
  model?: string

  /** Chemin vers l'image du monstre (optionnel) */
  image?: string

  /** Couleur associée au monstre (pour le cube 3D par défaut) */
  color?: string
}

/**
 * Collection de monstres indexée par ID
 */
export type MonsterCollection = Record<string, Monster>
