<script setup>
import { ref } from 'vue';

const isHovered = ref(false);
</script>

<template>
  <section class="max-w-6xl mx-auto px-6 pt-20 pb-24">
    <div class="text-center max-w-4xl mx-auto">
      <div class="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364-6.364l-2.121 2.121M7.757 16.243l-2.121 2.121M16.243 16.243l2.121 2.121M7.757 7.757L5.636 5.636"
          />
        </svg>
        カンファレンス運営を、もっとスマートに
      </div>

      <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
        スポンサー管理を<br />
        <span class="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent"> 一つのプラットフォームで </span>
      </h1>

      <p class="text-xl text-gray-600 mb-10 leading-relaxed">
        Partnerize Appは、カンファレンス運営チームのスポンサー対応を劇的に効率化します。<br />
        煩雑な管理業務から解放され、本当に大切なことに集中できます。
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="https://form-app-website.pages.dev/survey/R9x9EkhrJoZTQ9Wy9gQF"
          target="_blank"
          class="px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold text-lg shadow-lg shadow-blue-200 hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2"
          @mouseenter="isHovered = true"
          @mouseleave="isHovered = false"
        >
          無料で試用を申し込む
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 transition-transform"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            :class="{ 'translate-x-1': isHovered }"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </a>
        <a
          href="https://form-app-website.pages.dev/survey/xDp8uIhPAFWB70k4sTJC"
          target="_blank"
          class="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-lg border-2 border-blue-600 flex items-center justify-center"
        >
          フィードバックへの動線
        </a>
      </div>
    </div>
  </section>
</template>
