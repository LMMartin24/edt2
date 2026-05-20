<script setup lang="ts">
import { ref } from 'vue';
import SemesterDashboardView from '../features/semester-init/views/SemesterDashboardView.vue';
import TeacherDispoView from '../features/teacher-dispo/views/TeacherDispoView.vue';
import PedagogyMatchView from '../features/pedagogy-match/views/PedagogyMatchView.vue';
import GenerationLauncherView from '../features/scheduler-engine/views/GenerationLauncherView.vue';
import SchedulerCalendarView from '../features/scheduler-calendar/views/SchedulerCalendarView.vue';
import ScoreConfigView from '../features/score-config/views/ScoreConfigView.vue';

// 1. Navigation Principale à 2 Menus d'entrée
const currentMainMenu = ref<'dispos' | 'plannings'>('plannings');

// 2. Gestion du contexte de la génération sélectionnée
const selectedGenerationId = ref<string | null>(null);

// 3. Sous-navigation interne au planning sélectionné
const currentSubTab = ref<'matching' | 'engine' | 'calendar' | 'scores'>('matching');

// Handler pour capturer la sélection depuis le tableau de bord
const handleSelectGeneration = (generationId: string) => {
  selectedGenerationId.value = generationId;
  currentSubTab.value = 'matching'; // Redirection par défaut sur la première étape de config
};

// Quitter le détail d'un scénario pour revenir à la liste des générations
const closeGenerationContext = () => {
  selectedGenerationId.value = null;
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
    <nav class="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm sticky top-0 z-50">
      <div class="flex items-center gap-6">

        
        <div class="flex gap-2">
          <button 
            @click="currentMainMenu = 'plannings'" 
            :class="`text-xs font-bold px-4 py-2 rounded-lg transition-all ${currentMainMenu === 'plannings' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`"
          >
            🚀 Plannings & Scénarios
          </button>
          <button 
            @click="currentMainMenu = 'dispos'; closeGenerationContext()" 
            :class="`text-xs font-bold px-4 py-2 rounded-lg transition-all ${currentMainMenu === 'dispos' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`"
          >
            👥 Disponibilités RH
          </button>
        </div>
      </div>

      <div v-if="selectedGenerationId && currentMainMenu === 'plannings'" class="hidden md:flex items-center gap-2 text-xs">
        <span class="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>
        <span class="text-gray-500 font-medium">Scénario actif :</span>
        <span class="font-mono font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-700">{{ selectedGenerationId }}</span>
      </div>
    </nav>

    <div 
      v-if="selectedGenerationId && currentMainMenu === 'plannings'" 
      class="bg-indigo-900 text-indigo-100 px-6 py-2 flex items-center justify-between shadow-inner"
    >
      <div class="flex items-center gap-2">
        <button 
          @click="closeGenerationContext"
          class="text-xs bg-indigo-800 hover:bg-indigo-700 px-2.5 py-1 rounded-md font-medium transition-colors"
        >
          ← Retour aux générations
        </button>
        <div class="h-4 w-px bg-indigo-700 mx-2"></div>
        <nav class="flex gap-1">
          <button 
            @click="currentSubTab = 'matching'" 
            :class="`text-xs font-semibold px-3 py-1 rounded-md transition-all ${currentSubTab === 'matching' ? 'bg-white text-indigo-900 font-bold' : 'hover:bg-indigo-800'}`"
          >
            1. Affectations (Matrix)
          </button>
          <button 
            @click="currentSubTab = 'engine'" 
            :class="`text-xs font-semibold px-3 py-1 rounded-md transition-all ${currentSubTab === 'engine' ? 'bg-white text-indigo-900 font-bold' : 'hover:bg-indigo-800'}`"
          >
            2. Lancement IA
          </button>
          <button 
            @click="currentSubTab = 'calendar'" 
            :class="`text-xs font-semibold px-3 py-1 rounded-md transition-all ${currentSubTab === 'calendar' ? 'bg-white text-indigo-900 font-bold' : 'hover:bg-indigo-800'}`"
          >
            3. Grille & Conflits
          </button>
          <button 
            @click="currentSubTab = 'scores'" 
            :class="`text-xs font-semibold px-3 py-1 rounded-md transition-all ${currentSubTab === 'scores' ? 'bg-white text-indigo-900 font-bold' : 'hover:bg-indigo-800'}`"
          >
            4. Réglages des Scores
          </button>
        </nav>
      </div>
    </div>

    <main class="flex-1 py-6">
      <TeacherDispoView v-if="currentMainMenu === 'dispos'" />

      <template v-else-if="currentMainMenu === 'plannings'">
        <SemesterDashboardView 
          v-if="!selectedGenerationId" 
          @select-generation="handleSelectGeneration" 
        />

        <template v-else>
          <PedagogyMatchView 
            v-if="currentSubTab === 'matching'" 
            :generation-id="selectedGenerationId" 
          />
          <GenerationLauncherView 
            v-if="currentSubTab === 'engine'" 
            :generation-id="selectedGenerationId" 
          />
          <SchedulerCalendarView 
            v-if="currentSubTab === 'calendar'" 
            :generation-id="selectedGenerationId" 
          />
          <ScoreConfigView 
            v-if="currentSubTab === 'scores'" 
            :generation-id="selectedGenerationId" 
          />
        </template>
      </template>
    </main>
  </div>
</template>