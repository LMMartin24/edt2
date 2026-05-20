import type { Subject, Teacher, SubjectTeacherMatrix } from '../../../../shared/types';

export const MOCK_SUBJECTS: Subject[] = [
  { id: 101, program_id: 1, name: 'Architecture Réseau (BUT2)', hours_count: 45, semester_id: 'sem-2026-s2' },
  { id: 102, program_id: 1, name: 'Développement Web Avancé (BUT2)', hours_count: 60, semester_id: 'sem-2026-s2' },
  { id: 103, program_id: 1, name: 'Bases de Données NoSQL (BUT2)', hours_count: 30, semester_id: 'sem-2026-s2' },
  { id: 104, program_id: 2, name: 'Management de Projet (ALT2)', hours_count: 24, semester_id: 'sem-2026-s2' }
];

export const MOCK_TEACHERS_MATRIX: Teacher[] = [
  { id: 1, campus_id: 1, id_aurion: 'AUR-091', lastname: 'Dupont', firstname: 'Jean', email: 'j.dupont@ecole.fr', hourly_rate: 65, travel_cost: 25 },
  { id: 2, campus_id: 1, id_aurion: 'AUR-112', lastname: 'Martin', firstname: 'Sophie', email: 's.martin@ecole.fr', hourly_rate: 80, travel_cost: 0 },
  { id: 3, campus_id: 2, id_aurion: 'AUR-404', lastname: 'Leclerc', firstname: 'Pierre', email: 'p.leclerc@ecole.fr', hourly_rate: 55, travel_cost: 40 }
];

// Table de correspondance / matrice de compétences et limites issue de ton MCD 📝
export const INITIAL_MATRIX: SubjectTeacherMatrix[] = [
  { teacher_id: 1, subject_id: 101, max_groups: 2 }, // Jean gère les réseaux
  { teacher_id: 2, subject_id: 102, max_groups: 3 }, // Sophie gère le Web
  { teacher_id: 3, subject_id: 104, max_groups: 1 }  // Pierre gère le management
];

// État courant des affectations réelles du semestre (liaisons actives)
export interface Assignment {
  subject_id: number;
  teacher_id: number | null;
}

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  { subject_id: 101, teacher_id: 1 },
  { subject_id: 102, teacher_id: null }, // Non attitré au départ
  { subject_id: 103, teacher_id: null }, // Non attitré
  { subject_id: 104, teacher_id: 3 }
];