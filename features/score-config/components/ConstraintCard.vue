<script setup lang="ts">
import type { SoftConstraint } from '../types';

const props = defineProps<{
  constraint: SoftConstraint
}>();

const emit = defineEmits<{
  (e: 'update', payload: Partial<SoftConstraint>): void
}>();

const onWeightChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  emit('update', { weight: Number(target.value) });
};

const onToggle = (e: Event) => {
  const target = e.target as HTMLInputElement;
  emit('update', { is_enabled: target.checked });
};
</script>

<template>
  <div 
    class="p-5 border rounded-xl bg-white shadow-sm flex flex-col gap-4 transition-all duration-200"
    :class="{ 'opacity-50 bg-gray-50': !constraint.is_enabled }"
  >
    <div class="flex justify-between items-start gap-4">
      <div>
        <h4 class="font-semibold text-gray-900 text-base">{{ constraint.name }}</h4>
        <p class="text-sm text-gray-500 mt-1">{{ constraint.description }}</p>
      </div>
      <label class="relative inline-flex items-center cursor-pointer">
        <input 
          type="checkbox" 
          :checked="constraint.is_enabled" 
          @change="onToggle"
          class="sr-only peer"
        />
        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
      </label>
    </div>

    <div v-if="constraint.is_enabled" class="flex items-center gap-4 mt-2">
      <span class="text-xs font-mono text-gray-400 w-10">{{ constraint.min_weight }}</span>
      <input 
        type="range" 
        :min="constraint.min_weight" 
        :max="constraint.max_weight" 
        :value="constraint.weight"
        @input="onWeightChange"
        class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
      />
      <span class="text-xs font-mono text-gray-400 w-10 text-right">{{ constraint.max_weight }}</span>
      <span 
        class="ml-2 px-3 py-1 rounded text-sm font-mono font-bold w-16 text-center"
        :class="constraint.weight < 0 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'"
      >
        {{ constraint.weight }}
      </span>
    </div>
  </div>
</template>