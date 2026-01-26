<script setup lang="ts">
import TraccSVG from '@/assets/logo/tracc.svg?component';
const props = withDefaults(defineProps<{ className?: string }>(), { className: 'w-10 h-10' });
</script>

<template>
  <TraccSVG :class="props.className" />
</template>
