<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { dispoService } from '../services/dispo.service';
import type { Teacher, TeacherAvailability } from '../../../../shared/types';

const teachers = ref<Teacher[]>([]);
const selectedTeacherId = ref<number | null>(null);
const currentWeek = ref<number>(21); // Semestre de mai 2026
const availabilities = ref<TeacherAvailability[]>([]);

const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const semesterWeeks = [21, 22, 23, 24, 25, 26, 27, 28]; // Liste des semaines du semestre

const loadData = async () => {
  teachers.value = await dispoService.getTeachers();
  if (teachers.value.length > 0) {
    selectedTeacherId.value = teachers.value[0]?.id ?? null;
  }
};

const loadTeacherDispos = async () => {
  if (!selectedTeacherId.value) return;
  availabilities.value = await dispoService.getAvailabilities(selectedTeacherId.value, 'sem-2026-s2');
};

// Récupère ou initialise l'objet de la semaine courante
const getCurrentWeekDispo = () => {
  const found = availabilities.value.find(a => a.week_number === currentWeek.value);
  if (found) return found;
  
  return {
    teacher_id: selectedTeacherId.value || 0,
    semester_id: 'sem-2026-s2',
    week_number: currentWeek.value,
    days_of_the_week: []
  };
};

const toggleDay = async (day: string) => {
  if (!selectedTeacherId.value) return;
  
  const currentDispo = getCurrentWeekDispo();
  const dayIndex = currentDispo.days_of_the_week.indexOf(day);
  
  if (dayIndex === -1) {
    currentDispo.days_of_the_week.push(day);
  } else {
    currentDispo.days_of_the_week.splice(dayIndex, 1);
  }

  await dispoService.saveAvailability(currentDispo);
  await loadTeacherDispos();
};

// Feature 2.2 : Propager aux semaines vierges
const triggerDuplication = async () => {
  if (!selectedTeacherId.value) return;
  const targets = semesterWeeks.filter(w => w !== currentWeek.value);
  
  const duplicatedCount = await dispoService.duplicateAvailability(
    selectedTeacherId.value,
    'sem-2026-s2',
    currentWeek.value,
    targets
  );
  
  alert(`⚡ Duplication Lean réussie ! Modèle propagé sur ${duplicatedCount} semaines vierges.`);
  await loadTeacherDispos();
};

onMounted(loadData);
watch(selectedTeacherId, loadTeacherDispos);
</script>

<template>
  <div class="max-w-4xl mx-auto p-6">
    <header class="mb-8 border-b border-gray-100 pb-6 flex flex-col md:flex-row justify-between md:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Disponibilités Enseignants</h1>
        <p class="text-sm text-gray-500 mt-1">Définissez les fenêtres de présence hebdomadaires pour chaque intervenant.</p>
      </div>

      <div class="flex items-center gap-2">
        <label class="text-sm font-semibold text-gray-700">Enseignant :</label>
        <select 
          v-model="selectedTeacherId"
          class="rounded-lg border-gray-300 bg-white border p-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option v-for="t in teachers" :key="t.id" :value="t.id">
            M. / Mme {{ t.lastname }} {{ t.firstname }} ({{ t.id_aurion }})
          </option>
        </select>
      </div>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="bg-white p-4 border border-gray-200 rounded-xl shadow-sm h-fit">
        <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Semaines</h3>
        <div class="grid grid-cols-2 gap-2 md:grid-cols-1">
          <button 
            v-for="w in semesterWeeks" 
            :key="w"
            @click="currentWeek = w"
            :class="`text-left px-3 py-2 text-sm rounded-lg font-medium transition-all flex justify-between items-center ${currentWeek === w ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`"
          >
            <span>Semaine {{ w }}</span>
            <span :class="`text-xs px-1.5 py-0.2 rounded-full ${currentWeek === w ? 'bg-indigo-700 text-white' : 'bg-gray-100 text-gray-500'}`">
              {{ availabilities.find(a => a.week_number === w)?.days_of_the_week.length || 0 }} j
            </span>
          </button>
        </div>
      </div>

      <div class="md:col-span-3 flex flex-col gap-6">
        <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-lg font-bold text-gray-800">Grille de présence — Semaine {{ currentWeek }}</h2>
            <button 
              @click="triggerDuplication"
              class="text-xs bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200 px-3 py-2 rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1.5"
            >
              📋 Dupliquer sur le semestre
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button 
              v-for="day in days" 
              :key="day"
              @click="toggleDay(day)"
              class="p-4 border rounded-xl text-left transition-all flex justify-between items-center group relative overflow-hidden"
              :class="getCurrentWeekDispo().days_of_the_week.includes(day) 
                ? 'border-green-500 bg-green-50/50 text-green-900 font-semibold' 
                : 'border-gray-200 bg-white hover:border-gray-300 text-gray-700'"
            >
              <div class="flex items-center gap-3">
                <span class="text-lg">{{ getCurrentWeekDispo().days_of_the_week.includes(day) ? '🟢' : '⚪' }}</span>
                <span>{{ day }}</span>
              </div>
              <span 
                v-if="getCurrentWeekDispo().days_of_the_week.includes(day)"
                class="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-md"
              >
                Disponible
              </span>
              <span 
                v-else 
                class="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Cliquer pour ouvrir
              </span>
            </button>
          </div>
        </div>

        <div class="bg-amber-50/40 border border-amber-200/60 rounded-xl p-4 text-xs text-amber-900 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span>ℹ️</span>
            <span>**Données Financières (MCD) :** Rémunération : **{{ teachers.find(t => t.id === selectedTeacherId)?.hourly_rate }}€/h** • Déplacement : **{{ teachers.find(t => t.id === selectedTeacherId)?.travel_cost }}€/jour**.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>