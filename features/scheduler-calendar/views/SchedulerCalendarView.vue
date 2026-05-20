<script setup lang="ts">
import { ref, computed } from 'vue';

// Réception du contexte du scénario
defineProps<{
  generationId: string
}>();

// Structure des contrats d'heures / besoins d'affectation pour ce semestre
const assignmentLines = ref([
  { id: 'line-1', subjectCode: 'R3.01', subjectName: 'Architecture Réseau', hoursNeeded: 60, assignedTeacherId: 1, type: 'CM/TD' },
  { id: 'line-2', subjectCode: 'R3.02', subjectName: 'Développement Web Avancé', hoursNeeded: 45, assignedTeacherId: 2, type: 'TP' },
  { id: 'line-3', subjectCode: 'R3.05', subjectName: 'Bases de Données NoSQL', hoursNeeded: 30, assignedTeacherId: null, type: 'TD' },
  { id: 'line-4', subjectCode: 'R3.12', subjectName: 'Management de Projet', hoursNeeded: 24, assignedTeacherId: null, type: 'CM' },
]);

// Liste des enseignants disponibles et leurs charges actuelles / max (MCD)
const teachers = ref([
  { id: 1, name: 'M. Dupont', status: 'Titulaire', maxHours: 192, currentHours: 120 },
  { id: 2, name: 'Mme Martin', status: 'Vacataire', maxHours: 90, currentHours: 75 },
]);

// Actions de matching direct
const assignTeacher = (lineId: string, teacherId: string) => {
  const line = assignmentLines.value.find(l => l.id === lineId);
  const tId = teacherId ? Number(teacherId) : null;
  
  if (line) {
    // Si un prof était déjà affecté, on lui retire les heures théoriques
    if (line.assignedTeacherId) {
      const oldTeacher = teachers.value.find(t => t.id === line.assignedTeacherId);
      if (oldTeacher) oldTeacher.currentHours -= line.hoursNeeded;
    }
    
    line.assignedTeacherId = tId;
    
    // On ajoute les heures au nouveau prof affecté
    if (tId) {
      const newTeacher = teachers.value.find(t => t.id === tId);
      if (newTeacher) newTeacher.currentHours += line.hoursNeeded;
    }
  }
};

// Indicateur Global de complétion de la matrice d'affectation
const globalCoverage = computed(() => {
  const assigned = assignmentLines.value.filter(l => l.assignedTeacherId !== null).length;
  return Math.round((assigned / assignmentLines.value.length) * 100);
});
</script>

<template>
  <div class="max-w-7xl mx-auto p-6">
    <header class="mb-6 border-b border-gray-100 pb-6 flex flex-col md:flex-row justify-between md:items-center gap-4">
      <div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-mono font-bold uppercase px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded">Matrice des Besoins</span>
          <span class="text-xs text-gray-400 font-mono">Scénario rattaché : {{ generationId }}</span>
        </div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight mt-1">Affectations Pédagogiques</h1>
        <p class="text-sm text-gray-500 mt-1">Associez les enseignants aux modules de cours importés avant de lancer l'optimisation par le moteur d'IA.</p>
      </div>

      <div class="bg-white border border-gray-200 rounded-xl p-4 shadow-2xs min-w-[200px]">
        <div class="flex justify-between items-center text-xs font-bold text-gray-500 mb-1">
          <span>Taux d'affectation</span>
          <span :class="globalCoverage === 100 ? 'text-emerald-600' : 'text-indigo-600'">{{ globalCoverage }}%</span>
        </div>
        <div class="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            class="bg-indigo-600 h-full transition-all duration-500" 
            :style="`width: ${globalCoverage}%`"
          ></div>
        </div>
      </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <div class="lg:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-50/70 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <th class="p-4">Code / Module</th>
              <th class="p-4">Format</th>
              <th class="p-4">Volume</th>
              <th class="p-4 text-right">Intervenant</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 text-sm">
            <tr v-for="line in assignmentLines" :key="line.id" class="hover:bg-gray-50/50 transition-colors">
              <td class="p-4">
                <div class="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded inline-block mb-1">
                  {{ line.subjectCode }}
                </div>
                <div class="font-semibold text-gray-900">{{ line.subjectName }}</div>
              </td>
              <td class="p-4">
                <span class="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded">
                  {{ line.type }}
                </span>
              </td>
              <td class="p-4 font-mono font-semibold text-gray-700">
                {{ line.hoursNeeded }}h
              </td>
              <td class="p-4 text-right">
                <select
                  :value="line.assignedTeacherId || ''"
                  @change="e => assignTeacher(line.id, (e.target as HTMLSelectElement).value)"
                  class="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-700 focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="">-- Sélectionner --</option>
                  <option v-for="t in teachers" :key="t.id" :value="t.id">
                    {{ t.name }} ({{ t.status }})
                  </option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div>
          <h3 class="font-bold text-gray-900 text-xs uppercase tracking-wider">Suivi des Quotas RH</h3>
          <p class="text-[11px] text-gray-400 mt-0.5">Vérification de la charge de travail réglementaire.</p>
        </div>

        <div class="space-y-4">
          <div v-for="t in teachers" :key="t.id" class="p-3 bg-gray-50/50 border border-gray-100 rounded-xl space-y-2">
            <div class="flex justify-between items-center">
              <div>
                <h4 class="text-xs font-bold text-gray-900">{{ t.name }}</h4>
                <p class="text-[10px] text-gray-400">{{ t.status }}</p>
              </div>
              <span 
                :class="`text-xs font-mono font-bold ${t.currentHours > t.maxHours ? 'text-rose-600' : 'text-gray-700'}`"
              >
                {{ t.currentHours }} / {{ t.maxHours }}h
              </span>
            </div>

            <div class="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
              <div 
                :class="`h-full transition-all ${t.currentHours > t.maxHours ? 'bg-rose-500' : 'bg-emerald-500'}`"
                :style="`width: ${Math.min((t.currentHours / t.maxHours) * 100, 100)}%`"
              ></div>
            </div>
            
            <p v-if="t.currentHours > t.maxHours" class="text-[9px] text-rose-600 font-medium">
              ⚠️ Alerte : Dépassement du plafond d'heures autorisé !
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>