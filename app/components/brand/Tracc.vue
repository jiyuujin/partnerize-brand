<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    size?: 'large' | 'medium';
  }>(),
  {
    size: 'medium',
  },
);
</script>

<template>
  <div
    :class="`relative ${props.size === 'large' ? 'text-7xl md:text-8xl' : 'text-xl md:text-2xl'} font-black tracking-tight text-gray-dark flex items-center select-none`"
  >
    Tra
    <span class="relative flex items-center">
      <span class="relative z-10 leading-none">c</span>
      <span
        :class="`absolute ${props.size === 'large' ? 'left-[26px] md:left-[30px]' : 'left-[5px] md:left-[7px]'} text-mint-deep opacity-60 mix-blend-multiply leading-none`"
      >
        c
      </span>
    </span>
  </div>
</template>
