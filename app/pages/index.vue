<script setup>
useHead({
  title: 'Tracc - カンファレンスのスポンサー対応を、もっとスマートに',
  meta: [
    {
      name: 'description',
      content:
        'カンファレンスにおける協賛企業の情報管理、年ごとの協賛ステータス、特典対応を一元管理する β版 プロダクト Tracc のティザーサイトです。',
    },
    // クローズドβ なら有効化
    // { name: 'robots', content: 'noindex, nofollow' },
  ],
});
</script>

<template>
  <div class="min-h-screen bg-background">
    <Header />
    <Hero />
    <Feature />
    <Trial />
    <Footer />
  </div>
</template>
