import type { SoftConstraint } from '../types';

export const MOCK_SOFT_CONSTRAINTS: SoftConstraint[] = [
  {
    id: '1',
    code: 'penalty_vacataire_travel',
    name: 'Groupement des Heures Vacataires',
    description: 'Pénalise fortement le fait de faire déplacer un prof externe pour moins de 3h30 de cours dans sa journée.',
    category: 'finance',
    weight: -75,
    is_enabled: true,
    min_weight: -100,
    max_weight: 0
  },
  {
    id: '2',
    code: 'penalty_weekly_volatility',
    name: 'Stabilité Géographique Enseignant',
    description: 'Pénalise les changements de campus d\'un prof d\'une semaine sur l\'autre pour favoriser des blocs stables.',
    category: 'geo',
    weight: -50,
    is_enabled: true,
    min_weight: -100,
    max_weight: 0
  },
  {
    id: '3',
    code: 'penalty_student_isolated_hole',
    name: 'Chasse aux Trous Élèves',
    description: 'Applique une pénalité critique pour chaque fenêtre vide de plus d\'1h30 au milieu de la journée d\'un groupe.',
    category: 'student_comfort',
    weight: -90,
    is_enabled: true,
    min_weight: -100,
    max_weight: 0
  },
  {
    id: '4',
    code: 'bonus_extended_weekend',
    name: 'Bulle de Fin de Semaine',
    description: 'Accorde un bonus si l\'algorithme réussit à vider le campus le lundi matin ou le vendredi après-midi.',
    category: 'student_comfort',
    weight: 40,
    is_enabled: false,
    min_weight: 0,
    max_weight: 100
  }
];