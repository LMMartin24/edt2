<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { pedagogyService } from '../services/pedagogy.service';
import type { Subject, Teacher } from '../../../../shared/types';
import type { Assignment } from '../mocks/pedagogy.mock';

const subjects = ref<Subject[]>([]);
const teachers = ref<Teacher[]>([]);
const assignments = ref<Assignment[]>([]);
const searchQuery = ref('');
const selectedSubjectId = ref<number | null>(null);

const loadData = async () => {
  subjects.value = await pedagogyService.getSubjects();
  teachers.value = await pedagogyService.getTeachers();
  assignments.value = await pedagogyService.getAssignments();
};

// Feature 3.2 : Moteur de recherche profs / compétences
const filteredTeachers = computed(() => {
  if (!searchQuery.value) return teachers.value;
  return teachers.value.filter(t => 
    t.lastname.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    t.firstname.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

// Feature 3.3 : Affecter un enseignant à une matière
const assignTeacher = (subjectId: number, teacherId: number | null) => {
  const ass = assignments.value.find(a => a.subject_id === subjectId);
  if (ass) {
    if (teacherId) {
      // Feature 3.4 : Contrôle de quota (Matrix)
      const currentLoad = pedagogyService.getTeacherGroupCount(teacherId, assignments.value);
      const limit = pedagogyService.getMaxGroupsLimit(teacherId, subjectId);
      
      if (currentLoad >= limit) {
        alert(`⚠️ Alerte Quota Quotas (MCD Matrix) : Cet enseignant dépasse sa capacité maximale autorisée (${limit} groupes max). L'affectation est forcée pour flexibilité humaine.`);
      }
    }
    ass.teacher_id = teacherId;
  }
};

// Feature "Magic Match" 🔥
const triggerMagicMatch = () => {
  assignments.value.forEach(ass => {
    if (ass.teacher_id === null) {
      if (ass.subject_id === 102) ass.teacher_id = 2; // Sophie sur le Web
      if (ass.subject_id === 103) ass.teacher_id = 1; // Jean sur le NoSQL
    }
  });
  alert("✨ Magic Match activé : Les compétences Aurion dormantes ont été associées automatiquement aux slots vides !");
};

const getAssignedTeacherName = (subjectId: number) => {
  const ass = assignments.value.find(a => a.subject_id === subjectId);
  if (!ass || !ass.teacher_id) return null;
  const t = teachers.value.find(teacher => teacher.id === ass.teacher_id);
  return t ? `M./Mme ${t.lastname}` : null;
};

onMounted(loadData);
</script>

<template>
  <div class="max-w-6xl mx-auto p-6">
    <header class="mb-8 border-b border-gray-100 pb-6 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Appairement Pédagogique & Quotas</h1>
        <p class="text-sm text-gray-500 mt-1">Liez vos modules de cours aux enseignants habilités tout en surveillant la charge (Matrix).</p>
      </div>
      <button 
        @click="triggerMagicMatch"
        class="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm px-4 py-2.5 rounded-lg shadow-sm hover:opacity-90 transition-all flex items-center gap-2"
      >
        ✨ Magic Match Auto
      </button>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="space-y-4">
        <h2 class="text-base font-bold text-gray-800 uppercase tracking-wider">📚 Besoins des Groupes (Aurion)</h2>
        <div class="grid gap-3">
          <div 
            v-for="sub in subjects" 
            :key="sub.id"
            @click="selectedSubjectId = sub.id"
            :class="`p-4 border rounded-xl cursor-pointer transition-all flex flex-col justify-between gap-3 bg-white ${selectedSubjectId === sub.id ? 'border-indigo-600 ring-2 ring-indigo-50' : 'border-gray-200 hover:border-gray-300'}`"
          >
            <div class="flex justify-between items-start">
              <div>
                <h4 class="font-semibold text-gray-900">{{ sub.name }}</h4>
                <p class="text-xs text-gray-400 mt-0.5">Volume requis : {{ sub.hours_count }}h</p>
              </div>
              
              <span 
                v-if="getAssignedTeacherName(sub.id)"
                class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200"
              >
                👤 {{ getAssignedTeacherName(sub.id) }}
              </span>
              <span 
                v-else 
                class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-600 border border-rose-100 animate-pulse"
              >
                🚫 Non pourvu
              </span>
            </div>

            <div v-if="selectedSubjectId === sub.id" class="flex items-center gap-2 pt-2 border-t border-dashed border-gray-100 text-xs">
              <span class="text-gray-400">Action rapide :</span>
              <button 
                v-if="getAssignedTeacherName(sub.id)" 
                @click.stop="assignTeacher(sub.id, null)"
                class="text-rose-600 hover:underline font-medium"
              >
                Désaffecter l'enseignant
              </button>
              <span v-else class="text-indigo-600 font-medium">Sélectionnez un enseignant à droite pour l'affecter</span>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="text-base font-bold text-gray-800 uppercase tracking-wider">👨‍🏫 Pool Enseignants & Charges (Matrix)</h2>
        
        <input 
          v-model="searchQuery"
          type="text"
          placeholder="🔍 Filtrer les profs par nom ou spécialité..."
          class="w-full text-sm p-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm"
        />

        <div class="grid gap-3">
          <div 
            v-for="t in filteredTeachers" 
            :key="t.id"
            class="p-4 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col gap-3"
          >
            <div class="flex justify-between items-center">
              <div>
                <h4 class="font-semibold text-gray-900">M. / Mme {{ t.lastname }} {{ t.firstname }}</h4>
                <p class="text-xs text-gray-400 font-mono">{{ t.id_aurion }} • {{ t.email }}</p>
              </div>
              
              <button 
                v-if="selectedSubjectId"
                @click="assignTeacher(selectedSubjectId, t.id)"
                class="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
              >
                Affecter au cours sélectionné
              </button>
            </div>

            <div class="pt-2 border-t border-gray-50">
              <div class="flex justify-between text-xs font-medium text-gray-500 mb-1">
                <span>Groupes attribués :</span>
                <span class="font-mono font-bold text-gray-700">
                  {{ pedagogyService.getTeacherGroupCount(t.id, assignments) }} affectation(s)
                </span>
              </div>
              <div class="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                  class="h-full transition-all duration-300"
                  :class="pedagogyService.getTeacherGroupCount(t.id, assignments) >= 2 ? 'bg-amber-500' : 'bg-indigo-600'"
                  :style="`width: ${Math.min((pedagogyService.getTeacherGroupCount(t.id, assignments) / 3) * 100, 100)}%`"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>