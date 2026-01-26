<script setup lang="ts">
import { title } from '@/utils/constants';
</script>

<template>
  <header class="bg-white/80 backdrop-blur-sm border-b border-gray-light sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
      <div class="flex items-center gap-2">
        <div class="w-10 h-10 bg-mint-pale rounded-lg flex items-center justify-center p-1.5">
          <LogoTracc class="w-full h-full" />
        </div>
        <span class="text-xl font-bold bg-gradient-to-r from-mint-deep to-mint bg-clip-text text-transparent">
          {{ title }}
        </span>
      </div>
      <a
        href="https://form-app-website.pages.dev/survey/R9x9EkhrJoZTQ9Wy9gQF"
        target="_blank"
        class="px-5 py-2 bg-mint-deep text-white rounded-lg hover:bg-mint transition-colors font-medium"
      >
        試用を申し込む
      </a>
    </div>
  </header>
</template>
