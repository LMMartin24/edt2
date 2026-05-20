import { INITIAL_SEMESTERS, MOCK_AURION_EXTRACTION } from '../mocks/aurionData.mock';
import type { Semester, AurionImportSummary } from '../types';

export const semesterService = {
  async getSemesters(): Promise<Semester[]> {
    return new Promise((resolve) => setTimeout(() => resolve([...INITIAL_SEMESTERS]), 150));
  },

  async triggerAurionImport(semesterId: string): Promise<AurionImportSummary> {
    return new Promise((resolve) => {
      // On simule le "lourd" traitement d'aspiration d'Aurion
      setTimeout(() => {
        resolve({
          teachers_count: MOCK_AURION_EXTRACTION.teachers.length,
          rooms_count: MOCK_AURION_EXTRACTION.rooms.length,
          subjects_count: 18, // Estimation des matières
          groups_count: MOCK_AURION_EXTRACTION.groups.length
        });
      }, 2000); 
    });
  }
};