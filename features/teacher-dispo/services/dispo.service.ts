import { MOCK_TEACHERS, MOCK_AVAILABILITIES } from '../mocks/dispo.mock';
import type { Teacher, TeacherAvailability } from '../../../../shared/types';

export const dispoService = {
  async getTeachers(): Promise<Teacher[]> {
    return Promise.resolve([...MOCK_TEACHERS]);
  },

  async getAvailabilities(teacherId: number, semesterId: string): Promise<TeacherAvailability[]> {
    return Promise.resolve(MOCK_AVAILABILITIES.filter(a => a.teacher_id === teacherId && a.semester_id === semesterId));
  },

  async saveAvailability(availability: TeacherAvailability): Promise<void> {
    const index = MOCK_AVAILABILITIES.findIndex(a => 
      a.teacher_id === availability.teacher_id && 
      a.semester_id === availability.semester_id && 
      a.week_number === availability.week_number
    );

    if (index !== -1) {
      MOCK_AVAILABILITIES[index] = availability;
    } else {
      MOCK_AVAILABILITIES.push(availability);
    }
    return Promise.resolve();
  },

  // Feature 2.2 : Duplication intelligente sur les semaines vides (Sans écraser les cours existants)
  async duplicateAvailability(teacherId: number, semesterId: string, sourceWeek: number, targetWeeks: number[]): Promise<number> {
    const sourceDispo = MOCK_AVAILABILITIES.find(a => 
      a.teacher_id === teacherId && 
      a.semester_id === semesterId && 
      a.week_number === sourceWeek
    );

    if (!sourceDispo) throw new Error('Semaine source introuvable');

    let count = 0;
    targetWeeks.forEach(weekNum => {
      // Règle Métier : On vérifie si la semaine est "vierge" (pas de dispo déjà enregistrée)
      const exists = MOCK_AVAILABILITIES.some(a => 
        a.teacher_id === teacherId && 
        a.semester_id === semesterId && 
        a.week_number === weekNum
      );

      if (!exists) {
        MOCK_AVAILABILITIES.push({
          teacher_id: teacherId,
          semester_id: semesterId,
          week_number: weekNum,
          days_of_the_week: [...sourceDispo.days_of_the_week]
        });
        count++;
      }
    });

    return Promise.resolve(count);
  }
};