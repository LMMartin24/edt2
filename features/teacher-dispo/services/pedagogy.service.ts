import { MOCK_SUBJECTS, MOCK_TEACHERS_MATRIX, INITIAL_MATRIX, INITIAL_ASSIGNMENTS, type Assignment } from '../mocks/pedagogy.mock';
import type { Subject, Teacher } from '../../../../shared/types';

export const pedagogyService = {
  async getSubjects(): Promise<Subject[]> { return Promise.resolve([...MOCK_SUBJECTS]); },
  async getTeachers(): Promise<Teacher[]> { return Promise.resolve([...MOCK_TEACHERS_MATRIX]); },
  async getAssignments(): Promise<Assignment[]> { return ref(INITIAL_ASSIGNMENTS).value; },
  
  // Feature 3.1 & 3.4 : Détecter la charge d'un prof (nombre de groupes actuellement affectés)
  getTeacherGroupCount(teacherId: number, currentAssignments: Assignment[]): number {
    return currentAssignments.filter(a => a.teacher_id === teacherId).length;
  },

  getMaxGroupsLimit(teacherId: number, subjectId: number): number {
    const rules = INITIAL_MATRIX.find(m => m.teacher_id === teacherId && m.subject_id === subjectId);
    return rules ? rules.max_groups : 2; // 2 par défaut si non spécifié
  }
};