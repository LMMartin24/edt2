<script setup lang="ts">
import type { SemesterStatus } from '../types';

const props = defineProps<{ status: SemesterStatus }>();

const config = {
  configuring: { label: 'En configuration', css: 'bg-amber-50 text-amber-700 border-amber-200' },
  generated: { label: 'Généré par l\'IA', css: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  adjusted: { label: 'Ajusté manuellement', css: 'bg-green-50 text-green-700 border-green-200' }
};
</script>

<template>
  <span :class="`px-2.5 py-1 text-xs font-medium border rounded-full ${config[status].css}`">
    {{ config[status].label }}
  </span>
</template>