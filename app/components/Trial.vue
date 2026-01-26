
<script setup>
import { domain } from '@/utils/constants';
</script>

<template>
  <section class="max-w-6xl mx-auto px-6 py-20">
    <div class="bg-white rounded-3xl p-12 text-center border border-gray-light">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">今すぐ始めましょう</h2>
      <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
        Traccで、次回のカンファレンス運営を革新しませんか？<br />
        まずは無料トライアルでお試しください。
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          :href="`https://${domain}/`"
          target="_blank"
          class="px-10 py-4 bg-mint-deep text-white rounded-xl hover:bg-mint transition-all font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 inline-flex items-center gap-2"
        >
          プロダクトへ移動する
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </a>
        <a
          href="https://form-app-website.pages.dev/survey/xDp8uIhPAFWB70k4sTJC"
          target="_blank"
          class="px-8 py-4 bg-white text-mint-deep rounded-xl hover:bg-gray-50 transition-colors font-semibold text-lg border-2 border-mint-deep flex items-center justify-center"
        >
          フィードバックを送信する
        </a>
      </div>
    </div>
  </section>
</template>
