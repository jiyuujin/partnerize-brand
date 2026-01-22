<script setup lang="ts">
import FocusSVG from '@/assets/logo/focus.svg?component';
const props = withDefaults(defineProps<{ className?: string }>(), { className: 'w-10 h-10' });
</script>

<template>
  <FocusSVG :class="props.className" />
</template>
