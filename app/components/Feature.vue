<script setup>
import { features, upcomingFeatures } from '@/utils/constants';
</script>

<template>
  <section class="max-w-6xl mx-auto px-6 py-20">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">すべての機能が、ひとつに</h2>
      <p class="text-lg text-gray-600">スポンサー対応に必要なすべてを統合したプラットフォーム</p>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="(feature, index) in features"
        :key="index"
        class="bg-white p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group"
      >
        <div
          class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors"
        >
          <component :is="feature.icon" />
        </div>
        <h3 class="text-xl font-bold text-gray-900 mb-3">{{ feature.title }}</h3>
        <p class="text-gray-600 leading-relaxed">{{ feature.description }}</p>
      </div>
    </div>
  </section>
  <section class="max-w-6xl mx-auto px-6 py-16">
    <div class="bg-gradient-to-br from-blue-600 to-blue-500 rounded-3xl p-12 text-white">
      <div class="max-w-3xl mx-auto text-center">
        <h2 class="text-3xl font-bold mb-4">さらなる進化を予定</h2>
        <p class="text-blue-100 mb-10 text-lg">より便利になる新機能を開発中です</p>
        <div class="grid md:grid-cols-2 gap-6">
          <div
            v-for="(feature, index) in upcomingFeatures"
            :key="index"
            class="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
          >
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <component :is="feature.icon" />
              </div>
              <div class="text-left">
                <h3 class="font-bold text-lg mb-1">{{ feature.title }}</h3>
                <p class="text-blue-100 text-sm">{{ feature.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
