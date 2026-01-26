<script setup lang="ts">
import { title } from '@/utils/constants';
</script>

<template>
  <footer class="border-t border-gray-200 bg-white">
    <div class="max-w-6xl mx-auto px-6 py-8">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-2">
          <div class="w-10 h-10 bg-mint-pale rounded-lg flex items-center justify-center p-1.5">
            <LogoTracc class-name="w-full h-full" />
          </div>
          <span class="font-bold bg-gradient-to-r from-mint-deep to-mint bg-clip-text text-transparent">
            {{ title }}
          </span>
        </div>
        <p class="text-gray-600 text-sm">© 2026 nekohack inc. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>
