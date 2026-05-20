export type SemesterStatus = 'configuring' | 'generated' | 'adjusted';

export interface Semester {
  id: string;
  name: string;
  academic_year: string;
  status: SemesterStatus;
  created_at: string;
  imported_courses_count?: number;
}

export interface AurionImportSummary {
  teachers_count: number;
  rooms_count: number;
  subjects_count: number;
  groups_count: number;
}