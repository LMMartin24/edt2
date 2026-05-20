<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import type { SoftConstraint } from '../types';
import { scoreConfigService } from '../services/scoreConfig.service';
import ConstraintCard from '../components/ConstraintCard.vue';

const constraints = ref<SoftConstraint[]>([]);
const loading = ref(true);

const fetchConstraints = async () => {
  constraints.value = await scoreConfigService.getConstraints();
  loading.value = false;
};

const handleUpdate = async (id: string, payload: Partial<SoftConstraint>) => {
  const updated = await scoreConfigService.updateConstraint(id, payload);
  const index = constraints.value.findIndex(c => c.id === id);
  if (index !== -1) {
    constraints.value[index] = updated;
  }
};

// Regroupement par catégories pour structurer l'UI
const categories = computed(() => {
  return {
    finance: constraints.value.filter(c => c.category === 'finance'),
    geo: constraints.value.filter(c => c.category === 'geo'),
    comfort: constraints.value.filter(c => c.category === 'student_comfort'),
  };
});

onMounted(() => {
  fetchConstraints();
});
</script>

<template>
  <div class="max-w-4xl mx-auto p-6">
    <header class="mb-8 border-b border-gray-100 pb-6">
      <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Configuration des Contraintes Souples</h1>
      <p class="text-sm text-gray-500 mt-1">Ajustez la sensibilité du moteur d'optimisation pour équilibrer les coûts financiers et le confort des équipes.</p>
    </header>

    <div v-if="loading" class="text-center py-12 text-gray-400 font-medium">
      Initialisation de la matrice de score...
    </div>

    <div v-else class="space-y-8">
      <section v-if="categories.finance.length">
        <h2 class="text-base font-semibold text-gray-700 uppercase tracking-wider mb-4">💰 Optimisation Financière</h2>
        <div class="grid gap-4">
          <ConstraintCard v-for="c in categories.finance" :key="c.id" :constraint="c" @update="(p) => handleUpdate(c.id, p)" />
        </div>
      </section>

      <section v-if="categories.geo.length" class="pt-4">
        <h2 class="text-base font-semibold text-gray-700 uppercase tracking-wider mb-4">🌍 Stabilité Géographique</h2>
        <div class="grid gap-4">
          <ConstraintCard v-for="c in categories.geo" :key="c.id" :constraint="c" @update="(p) => handleUpdate(c.id, p)" />
        </div>
      </section>

      <section v-if="categories.comfort.length" class="pt-4">
        <h2 class="text-base font-semibold text-gray-700 uppercase tracking-wider mb-4">🎓 Confort & Pédagogie</h2>
        <div class="grid gap-4">
          <ConstraintCard v-for="c in categories.comfort" :key="c.id" :constraint="c" @update="(p) => handleUpdate(c.id, p)" />
        </div>
      </section>
    </div>
  </div>
</template>