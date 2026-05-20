import type { Semester } from '../types';

export const INITIAL_SEMESTERS: Semester[] = [
  {
    id: 'sem-2026-s1',
    name: 'Semestre 1',
    academic_year: '2026-2027',
    status: 'adjusted',
    created_at: '2026-02-10',
    imported_courses_count: 142
  },
  {
    id: 'sem-2026-s2',
    name: 'Semestre 2',
    academic_year: '2026-2027',
    status: 'configuring',
    created_at: '2026-05-18',
    imported_courses_count: 0
  }
];

export const MOCK_AURION_EXTRACTION = {
  teachers: [
    { id: 1, lastname: 'Dupont', firstname: 'Jean', email: 'j.dupont@ecole.fr', campus_id: 1 },
    { id: 2, lastname: 'Martin', firstname: 'Sophie', email: 's.martin@ecole.fr', campus_id: 1 },
    { id: 3, lastname: 'Leclerc', firstname: 'Pierre', email: 'p.leclerc@ecole.fr', campus_id: 2 }
  ],
  rooms: [
    { id: 1, name: 'Amphi A', capacity: 120, campus_id: 1 },
    { id: 2, name: 'Salle TD 102', capacity: 35, campus_id: 1 },
    { id: 3, name: 'Labo Info 1', capacity: 24, campus_id: 2 }
  ],
  groups: [
    { id: 1, name: 'INFO FI BUT2 - A', program_id: 101, campus_id: 1 },
    { id: 2, name: 'INFO FI BUT2 - B', program_id: 101, campus_id: 1 },
    { id: 3, name: 'INFO ALT BUT2', program_id: 102, campus_id: 2 }
  ]
};