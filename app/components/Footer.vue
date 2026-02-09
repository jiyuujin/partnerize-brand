<script setup lang="ts">
import { footerLinks } from '~/utils/constants';
</script>

<template>
  <footer class="border-t border-gray-200 bg-white">
    <div class="max-w-6xl mx-auto px-6 py-10">
      <div class="flex flex-col md:flex-row justify-between items-center gap-8">
        <div class="flex items-center gap-2">
          <div class="w-10 h-10 bg-mint-pale rounded-lg flex items-center justify-center p-1.5">
            <LogoTracc class-name="w-full h-full" />
          </div>
          <BrandTracc />
        </div>

        <nav class="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-600">
          <a
            v-for="link in footerLinks"
            :key="link.url"
            :href="link.url"
            class="hover:text-gray-900"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ link.label }}
          </a>
        </nav>

        <p class="text-gray-500 text-xs md:text-sm">© 2026 nekohack inc. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>
