import { MOCK_SOFT_CONSTRAINTS } from '../mocks/scoreConstraints.mock';
import type { SoftConstraint } from '../types';

export const scoreConfigService = {
  async getConstraints(): Promise<SoftConstraint[]> {
    // Simule une attente réseau de 200ms pour le réalisme de l'UI
    return new Promise((resolve) => {
      setTimeout(() => resolve([...MOCK_SOFT_CONSTRAINTS]), 200);
    });
  },

  async updateConstraint(id: string, payload: Partial<SoftConstraint>): Promise<SoftConstraint> {
    const constraint = MOCK_SOFT_CONSTRAINTS.find(c => c.id === id);
    if (!constraint) throw new Error('Contrainte introuvable');
    Object.assign(constraint, payload);
    return Promise.resolve({ ...constraint });
  }
};