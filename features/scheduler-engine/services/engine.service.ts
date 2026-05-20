import type { CalendarEvent, Subject, Teacher } from '../../../../shared/types';

export const schedulerEngineService = {
  // Simule les logs de progression de l'algo Python
  getGenerationSteps() {
    return [
      "Initialisation du moteur de contraintes...",
      "Analyse des disponibilités enseignants (MCD/RH)...",
      "Calcul des scores de déplacement par campus...",
      "Distribution des quotas Matrix (Feature 3.4)...",
      "Optimisation de la chasse aux trous (Feature 5.3)...",
      "Vérification de la capacité des salles...",
      "Finalisation du planning du semestre..."
    ];
  },

  // Simule la création des événements basée sur les affectations
  async generateMockSchedule(assignments: any[], subjects: Subject[]): Promise<CalendarEvent[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const events: CalendarEvent[] = [];
        let idCounter = 1;

        assignments.forEach(ass => {
          if (!ass.teacher_id) return;
          
          const sub = subjects.find(s => s.id === ass.subject_id);
          if (!sub) return;

          // Feature 4.2 : Respect des blocs (On simule 3 séances de 3h par matière)
          for (let i = 0; i < 3; i++) {
            const startHour = 9 + (i * 3); // 9h, 12h, 15h
            events.push({
              id: `evt-${idCounter++}`,
              teacher_id: ass.teacher_id,
              group_id: 1, // Fixé pour le POC
              subject_id: sub.id,
              room_id: 1,  // Amphi A par défaut
              name: sub.name,
              // On simule une date en juin 2026
              start_date: `2026-06-22T0${startHour}:00:00`,
              end_date: `2026-06-22T${startHour + 3}:00:00`
            });
          }
        });
        resolve(events);
      }, 500);
    });
  }
};