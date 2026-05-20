import type { Subject, Teacher, SubjectTeacherMatrix, TeacherAvailability } from '../../../../shared/types';
export const MOCK_TEACHERS: Teacher[] = [
  { id: 1, campus_id: 1, id_aurion: 'AUR-091', lastname: 'Dupont', firstname: 'Jean', email: 'j.dupont@ecole.fr', hourly_rate: 65, travel_cost: 25 },
  { id: 2, campus_id: 1, id_aurion: 'AUR-112', lastname: 'Martin', firstname: 'Sophie', email: 's.martin@ecole.fr', hourly_rate: 80, travel_cost: 0 },
  { id: 3, campus_id: 2, id_aurion: 'AUR-404', lastname: 'Leclerc', firstname: 'Pierre', email: 'p.leclerc@ecole.fr', hourly_rate: 55, travel_cost: 40 }
];

// État par défaut : au début, la semaine 21 est partiellement remplie pour Jean Dupont
export const MOCK_AVAILABILITIES: TeacherAvailability[] = [
  {
    teacher_id: 1,
    semester_id: 'sem-2026-s2',
    week_number: 21,
    days_of_the_week: ['Lundi', 'Mardi', 'Mercredi']
  },
  {
    teacher_id: 1,
    semester_id: 'sem-2026-s2',
    week_number: 22,
    days_of_the_week: ['Lundi', 'Mardi', 'Jeudi', 'Vendredi']
  }
];