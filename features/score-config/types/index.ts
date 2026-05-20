export type ConstraintCategory = 'finance' | 'geo' | 'pedagogy' | 'student_comfort';

export interface SoftConstraint {
  id: string;
  code: string;
  name: string;
  description: string;
  category: ConstraintCategory;
  weight: number;       // Valeur actuelle du curseur
  is_enabled: boolean;  // Active ou non l'optimisation
  min_weight: number;   // Borne minimale (ex: -100)
  max_weight: number;   // Borne maximale (ex: 0 ou 100)
}