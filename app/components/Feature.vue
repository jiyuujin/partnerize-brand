<script setup>
import { features, useCases } from '@/utils/constants';
</script>

<template>
  <section class="max-w-6xl mx-auto px-6 py-20">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-dark mb-4">すべての機能が、ひとつに</h2>
      <p class="text-lg text-gray-600">スポンサー対応に必要なすべてを統合したプラットフォーム</p>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="(feature, index) in features"
        :key="index"
        class="bg-white p-8 rounded-2xl border border-gray-light hover:border-mint-deep hover:shadow-xl transition-all duration-300 group"
      >
        <div
          class="w-12 h-12 bg-mint-pale rounded-xl flex items-center justify-center text-mint-deep mb-4 group-hover:bg-mint-deep group-hover:text-white transition-colors"
        >
          <component :is="feature.icon" />
        </div>
        <h3 class="text-xl font-bold text-gray-dark mb-3">{{ feature.title }}</h3>
        <p class="text-gray-600 leading-relaxed">{{ feature.description }}</p>
      </div>
    </div>
  </section>
  <section class="max-w-6xl mx-auto px-6 py-20 border-t border-gray-100">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-dark mb-4">利用シーン</h2>
      <p class="text-lg text-gray-600">準備期間からイベント当日まで、あらゆるフェーズを支えます</p>
    </div>
    <div class="grid md:grid-cols-3 gap-10">
      <div v-for="(scene, index) in useCases" :key="index" class="group">
        <div
          class="aspect-video bg-mint-pale rounded-2xl flex items-center justify-center mb-6 border border-mint/10 group-hover:border-mint-deep/30 transition-colors overflow-hidden relative"
        >
          <div v-if="scene.imageType === 'api'" class="text-center">
            <code class="text-xs text-mint-deep bg-white px-3 py-1 rounded shadow-sm">GET /api/v1/sponsorships</code>
          </div>
          <svg
            v-else-if="scene.imageType === 'field'"
            xmlns="http://www.w3.org/2000/svg"
            class="w-12 h-12 text-mint-deep"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="w-12 h-12 text-mint-deep"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
          <span
            class="absolute top-3 left-3 px-2 py-1 bg-white/80 backdrop-blur-sm text-[10px] font-bold text-mint-deep rounded uppercase tracking-wider shadow-sm"
          >
            {{ scene.tag }}
          </span>
        </div>
        <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-mint-deep transition-colors">
          {{ scene.title }}
        </h3>
        <p class="text-gray-600 text-sm leading-relaxed">
          {{ scene.description }}
        </p>
      </div>
    </div>
    <div class="mt-12 text-center">
      <p class="text-sm text-gray-500 bg-gray-50 inline-block px-6 py-3 rounded-full border border-gray-100">
        💡 <strong>開発者の方へ：</strong> 一部の外部公開APIを提供開始しています。
        <a :href="surveyUrl" target="_blank" class="text-mint-deep underline hover:no-underline ml-1">詳細はお問い合わせください</a>
      </p>
    </div>
  </section>
  <section class="max-w-6xl mx-auto px-6 py-16">
    <div class="bg-mint-pale rounded-3xl p-8 md:p-12 border border-mint/20 relative overflow-hidden">
      <div class="max-w-3xl mx-auto text-center relative z-10">
        <h2 class="text-3xl font-bold mb-4 text-gray-dark">
          {{ apiInfo.title }}
        </h2>
        <p class="text-gray-medium mb-10 text-lg leading-relaxed">
          {{ apiInfo.description }}
        </p>

        <div class="bg-gray-dark p-6 rounded-2xl shadow-inner inline-block w-full max-w-xl text-left border border-gray-700 mb-8">
          <div class="flex gap-2 mb-3">
            <div class="w-3 h-3 rounded-full bg-red-400/40"></div>
            <div class="w-3 h-3 rounded-full bg-yellow-400/40"></div>
            <div class="w-3 h-3 rounded-full bg-green-400/40"></div>
          </div>
          <code class="font-mono text-sm sm:text-base text-mint-light block overflow-x-auto whitespace-nowrap pb-2">
            <span class="text-gray-500">// スポンサー情報を取得</span><br />
            {{ apiInfo.codeSnippet }}
          </code>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            :href="apiInfo.swaggerUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center px-8 py-4 bg-gray-dark text-white font-bold rounded-xl hover:bg-black transition-all shadow-lg group"
          >
            <svg class="w-5 h-5 mr-3 text-mint-deep group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 22c-5.52 0-10-4.48-10-10S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z"
              />
              <path d="M11 7h2v10h-2zM7 11h10v2H7z" />
            </svg>
            APIドキュメント (Swagger)
          </a>
        </div>

        <p class="mt-8 text-sm text-gray-medium">
          {{ apiInfo.note }}
        </p>
      </div>
    </div>
  </section>
</template>
