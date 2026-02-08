<script setup lang="ts">
const { open } = useChatBot();
</script>

<template>
  <header class="bg-white/80 backdrop-blur-sm border-b border-gray-light sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
      <div class="flex items-center gap-2">
        <div class="w-10 h-10 bg-mint-pale rounded-lg flex items-center justify-center p-1.5">
          <LogoTracc class="w-full h-full" />
        </div>
        <BrandTracc />
      </div>
      <button @click="open" class="px-5 py-2 bg-mint-deep text-white rounded-lg hover:bg-mint transition-colors font-medium">
        試用を申し込む
      </button>
    </div>
  </header>
</template>
