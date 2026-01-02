<script setup>
const features = [
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M12 12a4 4 0 100-8 4 4 0 000 8z"/></svg>`,
    },
    title: 'ランク別特典管理',
    description: 'スポンサーランクごとの特典を一元管理。柔軟なカスタマイズが可能です。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6M9 16h6M9 8h6M4 6h16M4 18h16"/></svg>`,
    },
    title: '協賛資料管理',
    description: 'スポンサー向け資料を整理して共有。常に最新の情報を届けられます。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z"/></svg>`,
    },
    title: 'タスク管理',
    description: 'スポンサー対応のタスクを漏れなく管理。チーム全体で進捗を共有。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20h9M12 4h9M4 12h16M4 4v16"/></svg>`,
    },
    title: '専用ページ',
    description: '各スポンサー向けの専用ページを自動生成。必要な情報にすぐアクセス。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v8m-4-4h8"/></svg>`,
    },
    title: '次回向けメモ',
    description: '来年の運営をスムーズに。対応履歴や改善点を記録・引き継ぎ。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v18h18"/></svg>`,
    },
    title: 'アンケート管理',
    description: 'スポンサー満足度を測定。次回イベントの改善に活かせます。',
  },
];

const upcomingFeatures = [
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
    },
    title: 'Slack通知',
    description: '重要な更新をリアルタイムで',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    },
    title: 'メール通知',
    description: '自動リマインドで対応漏れゼロ',
  },
];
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
