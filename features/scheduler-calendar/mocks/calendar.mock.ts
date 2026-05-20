import type { CalendarEvent } from '../../../../shared/types';

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'evt-1',
    teacher_id: 1, // M. Dupont
    group_id: 1,  // BUT2-A
    subject_id: 101,
    room_id: 1,   // Amphi A
    name: 'Architecture Réseau',
    start_date: '08:30',
    end_date: '11:30'
  },
  {
    id: 'evt-2',
    teacher_id: 2, // Mme Martin
    group_id: 1,  // BUT2-A
    subject_id: 102,
    room_id: 2,   // Salle TD 102
    name: 'Développement Web Avancé',
    start_date: '13:00',
    end_date: '16:00'
  },
  {
    id: 'evt-3',
    teacher_id: 1, // Conflit simulé : M. Dupont sur le même créneau que Sophie !
    group_id: 2,  // BUT2-B
    subject_id: 103,
    room_id: 2,   // Même salle (TD 102) !
    name: 'Bases de Données NoSQL',
    start_date: '13:00',
    end_date: '16:00'
  }
];
