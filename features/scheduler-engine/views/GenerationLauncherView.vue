<script setup lang="ts">
import { ref } from 'vue';
import { schedulerEngineService } from '../services/engine.service';

const isGenerating = ref(false);
const progress = ref(0);
const currentStepIndex = ref(0);
const generationLogs = ref<string[]>([]);
const isDone = ref(false);

const steps = schedulerEngineService.getGenerationSteps();

const startGeneration = async () => {
  isGenerating.value = true;
  isDone.value = false;
  progress.value = 0;
  currentStepIndex.value = 0;
  generationLogs.value = [];

  // Simulation du temps de calcul de l'algo (4 secondes)
  const interval = setInterval(() => {
    progress.value += 1.5;
    
    // Changement de log tous les 15% de progression
    if (progress.value > (currentStepIndex.value + 1) * 14 && currentStepIndex.value < steps.length) {
    const currentLog = steps[currentStepIndex.value];
    if (currentLog) {
        generationLogs.value.unshift(currentLog);
    }
    currentStepIndex.value++;
    }

    if (progress.value >= 100) {
      clearInterval(interval);
      isGenerating.value = false;
      isDone.value = true;
      progress.value = 100;
    }
  }, 50);
};
</script>

<template>
  <div class="max-w-3xl mx-auto p-6">
    <div class="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
      <div class="p-8 text-center border-b border-gray-50">
        <div class="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
          🚀
        </div>
        <h1 class="text-2xl font-bold text-gray-900">Moteur de Génération Automatique</h1>
        <p class="text-sm text-gray-500 mt-2 max-w-md mx-auto">
          L'algorithme va croiser les disponibilités des profs, les quotas de groupes et les capacités des salles pour créer le planning optimal.
        </p>
      </div>

      <div class="p-8">
        <div v-if="!isGenerating && !isDone" class="text-center">
          <div class="mb-8 p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl">
            <h4 class="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-2">Prêt pour le semestre 2</h4>
            <div class="flex justify-around text-sm text-indigo-900 font-medium">
              <span>👤 12 Profs</span>
              <span>🏫 8 Salles</span>
              <span>📚 42 Modules</span>
            </div>
          </div>
          
          <button 
            @click="startGeneration"
            class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Lancer la génération du semestre
          </button>
        </div>

        <div v-if="isGenerating" class="space-y-6 animate-fade-in">
          <div class="space-y-2">
            <div class="flex justify-between text-sm font-bold text-gray-700">
              <span>Calcul de l'emploi du temps...</span>
              <span>{{ Math.round(progress) }}%</span>
            </div>
            <div class="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200">
              <div 
                class="h-full bg-indigo-600 transition-all duration-100 ease-linear"
                :style="`width: ${progress}%`"
              ></div>
            </div>
          </div>

          <div class="bg-gray-900 rounded-lg p-4 h-48 overflow-y-auto font-mono text-xs text-green-400 space-y-1">
            <div v-for="(log, i) in generationLogs" :key="i" class="flex gap-2">
              <span class="text-gray-600">[{{ new Date().toLocaleTimeString() }}]</span>
              <span>{{ log }}</span>
            </div>
            <div class="animate-pulse text-white">_ Executing solver...</div>
          </div>
        </div>

        <div v-if="isDone" class="text-center space-y-6 animate-bounce-in">
          <div class="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl">
            ✅
          </div>
          <div>
            <h2 class="text-xl font-bold text-gray-900">Génération terminée !</h2>
            <p class="text-sm text-gray-500">142 événements ont été positionnés sans conflit majeur.</p>
          </div>
          
          <div class="flex gap-3">
            <button 
              @click="isDone = false"
              class="flex-1 py-3 border border-gray-300 text-gray-600 rounded-xl font-semibold hover:bg-gray-50"
            >
              Réinitialiser
            </button>
            <button 
              class="flex-1 py-3 bg-green-600 text-white rounded-xl font-semibold shadow-md"
            >
              Voir le calendrier
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in { animation: fadeIn 0.4s ease-out; }
.animate-bounce-in { animation: bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55); }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes bounceIn {
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
}
</style>