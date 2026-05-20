<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Semester } from '../../../../shared/types';
import { semesterService } from '../services/semester.service';
import StatusBadge from '../components/StatusBadge.vue';

// Contrat d'interface local pour modéliser la génération sous le semestre
interface GenerationMock {
  id: string;
  semester_id: string;
  name: string;
  status: 'draft' | 'generating' | 'completed';
  score?: number;
  created_at: string;
}

// Déclaration de l'émetteur d'événements pour app.vue
const emit = defineEmits<{
  (e: 'select-generation', generationId: string): void
}>();

// Déclaration stricte du tableau réactif
// On accepte le type Semester global OU le type renvoyé par ton service local
const semesters = ref<any[]>([]);
const loading = ref(true);
const importingId = ref<string | null>(null);
const importSummary = ref<any | null>(null);

// Liste réactive des générations (scénarios de test pour le POC)
const generations = ref<GenerationMock[]>([
  { id: 'gen-1', semester_id: 'sem-1', name: 'Scénario V1 - Optimisation Coûts', status: 'completed', score: 84, created_at: '2026-05-18' },
  { id: 'gen-2', semester_id: 'sem-1', name: 'Scénario V2 - Confort Profs (Pas de trous)', status: 'draft', score: 62, created_at: '2026-05-19' }
]);

const loadData = async () => {
  // Transtypage de la réponse du service pour forcer l'alignement avec le type partagé global
  const fetchedSemesters = await semesterService.getSemesters() as Semester[];
  
  // Si la liste renvoyée par le service est vide, on injecte un semestre par défaut pour le POC
  if (fetchedSemesters.length === 0) {
    semesters.value = [{
      id: 'sem-1',
      name: 'Semestre 2 (BUT2 / ALT2)',
      academic_year: '2025-2026',
      status: 'configuring',
      created_at: '2026-02-15',
      imported_courses_count: 42
    } as Semester]; // Forçage du type pour éviter l'inférence d'un type anonyme
  } else {
    semesters.value = fetchedSemesters;
  }
  loading.value = false;
};

const handleCreateSemester = async () => {
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const newId = `sem-${Date.now()}`;

  const newSem: Semester = {
    id: newId,
    name: `Semestre ${semesters.value.length + 1}`,
    academic_year: '2026-2027',
    status: 'configuring',
    created_at: formattedDate,
    imported_courses_count: 0
  };
  
  semesters.value.push(newSem);
  await handleAurionSync(newSem.id);
};

// Feature : Ajouter un nouveau scénario de planning vierge sur un semestre
const handleCreateGeneration = (semesterId: string) => {
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const semesterGenCount = generations.value.filter(g => g.semester_id === semesterId).length;
  
  const newGen: GenerationMock = {
    id: `gen-${Date.now()}`,
    semester_id: semesterId,
    name: `Scénario V${semesterGenCount + 1} - Nouveau Planning`,
    status: 'draft',
    created_at: formattedDate
  };
  
  generations.value.push(newGen);
};

const handleAurionSync = async (id: string) => {
  importingId.value = id;
  importSummary.value = null;
  
  try {
    const summary = await semesterService.triggerAurionImport(id);
    importSummary.value = summary;
    
    const sem = semesters.value.find(s => s.id === id);
    if (sem) sem.imported_courses_count = 42;
  } catch (error) {
    console.error(error);
  } finally {
    importingId.value = null;
  }
};

onMounted(loadData);
</script>

<template>
  <div class="max-w-5xl mx-auto p-6">
    <div class="flex justify-between items-center mb-8 pb-6 border-b border-gray-100">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Plannings & Scénarios</h1>
        <p class="text-sm text-gray-500 mt-1">Gérez vos semestres et lancez plusieurs simulations d'emplois du temps pour un même référentiel.</p>
      </div>
      <button 
        @click="handleCreateSemester"
        class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors flex items-center gap-2"
      >
        <span>＋</span> Initialiser un Semestre
      </button>
    </div>

    <div v-if="importSummary" class="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex justify-between items-center animate-fade-in">
      <div class="flex items-center gap-3">
        <span class="text-xl">⚡</span>
        <p class="text-sm text-green-800 font-medium">
          <strong>Aspiration Aurion réussie !</strong> Référentiels importés : 
          <span class="underline">{{ importSummary.teachers_count }} profs</span>, 
          <span class="underline">{{ importSummary.rooms_count }} salles</span>, et 
          <span class="underline">{{ importSummary.groups_count }} groupes</span>.
        </p>
      </div>
      <button @click="importSummary = null" class="text-green-500 hover:text-green-700 text-sm font-bold px-2">✕</button>
    </div>

    <div v-if="loading" class="text-center py-12 text-gray-400">Chargement des semestres actifs...</div>
    
    <div v-else class="grid gap-6">
      <div 
        v-for="sem in semesters" 
        :key="sem.id"
        class="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
      >
        <div class="p-5 bg-gray-50/70 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="p-2.5 bg-indigo-50 rounded-xl text-indigo-600 text-lg">📅</div>
            <div>
              <div class="flex items-center gap-2">
                <h3 class="font-bold text-gray-900 text-base">{{ sem.name }}</h3>
                <span class="text-[10px] text-gray-500 font-mono bg-gray-200 px-1.5 py-0.5 rounded">{{ sem.academic_year }}</span>
              </div>
              <p class="text-xs text-gray-400 mt-0.5">Créé le {{ sem.created_at }} • {{ sem.imported_courses_count || 0 }} modules de cours détectés</p>
            </div>
          </div>

          <div class="flex items-center gap-2 self-end sm:self-auto">
            <StatusBadge :status="sem.status" />
            
            <button 
              @click="handleAurionSync(sem.id)"
              :disabled="importingId !== null"
              class="px-3 py-1.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-semibold shadow-2xs transition-all flex items-center gap-1.5"
            >
              <span v-if="importingId === sem.id" class="animate-spin">⏳</span>
              <span v-else>🔄</span>
              Sync Aurion
            </button>
          </div>
        </div>

        <div class="p-5 bg-white space-y-4">
          <div class="flex justify-between items-center">
            <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider">Simulations & Plannings Générés</h4>
            <button 
              @click="handleCreateGeneration(sem.id)"
              class="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1"
            >
              ⚡ Créer une variante de planning
            </button>
          </div>

          <div 
            v-if="generations.filter(g => g.semester_id === sem.id).length === 0" 
            class="text-center py-6 border border-dashed border-gray-200 rounded-xl text-xs text-gray-400"
          >
            Aucune simulation générée pour le moment. Cliquez sur "Créer une variante" pour lancer le processus.
          </div>

          <div v-else class="grid gap-3">
            <div 
              v-for="gen in generations.filter(g => g.semester_id === sem.id)" 
              :key="gen.id"
              class="p-4 border border-gray-100 rounded-xl bg-gray-50/30 hover:bg-gray-50 flex items-center justify-between transition-colors"
            >
              <div class="flex items-center gap-3">
                <span class="text-sm">🔮</span>
                <div>
                  <h5 class="text-xs font-bold text-gray-900">{{ gen.name }}</h5>
                  <p class="text-[11px] text-gray-400 mt-0.5">Initiale : {{ gen.created_at }}</p>
                </div>
              </div>

              <div class="flex items-center gap-4">
                <div v-if="gen.score" class="text-right hidden sm:block">
                  <span class="text-[10px] uppercase font-bold text-gray-400 block tracking-tight">Score Global</span>
                  <span :class="`font-mono text-xs font-bold ${gen.score >= 80 ? 'text-emerald-600' : 'text-amber-600'}`">
                    {{ gen.score }} / 100
                  </span>
                </div>

                <span 
                  :class="`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    gen.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                  }`"
                >
                  {{ gen.status === 'completed' ? 'Prêt' : 'Brouillon' }}
                </span>

                <button 
                  @click="emit('select-generation', gen.id)"
                  class="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs px-3 py-1.5 rounded-lg transition-colors shadow-2xs"
                >
                  Configurer / Ouvrir →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>