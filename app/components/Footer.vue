<script setup lang="ts">
import { title } from '@/utils/constants';
</script>

<template>
  <footer class="border-t border-gray-200 bg-white">
    <div class="max-w-6xl mx-auto px-6 py-8">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z"
              />
            </svg>
          </div>
          <span class="font-bold text-gray-900">
            {{ title }}
          </span>
        </div>
        <p class="text-gray-600 text-sm">© 2026 nekohack inc. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>
