<script setup>
useHead({
  title: 'Tracc - カンファレンスのスポンサー対応を、もっとスマートに',
  meta: [
    {
      name: 'description',
      content:
        'カンファレンスにおける協賛企業の情報管理、年ごとの協賛ステータス、特典対応を一元管理する β版 プロダクト Tracc のティザーサイトです。',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: 'Tracc - カンファレンスのスポンサー対応を、もっとスマートに' },
    {
      property: 'og:description',
      content:
        '【招待制】カンファレンスにおける協賛企業の情報管理、年ごとの協賛ステータス、特典対応を一元管理する β版 プロダクト Tracc のティザーサイトです。',
    },
    { property: 'og:image', content: `https://${brandDomain}/og/base.png` },
    { property: 'og:site_name', content: 'Tracc' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Tracc - カンファレンスのスポンサー対応を、もっとスマートに' },
    {
      name: 'twitter:description',
      content:
        '【招待制】カンファレンスにおける協賛企業の情報管理、年ごとの協賛ステータス、特典対応を一元管理する β版 プロダクト Tracc のティザーサイトです。',
    },
    { name: 'twitter:image', content: `https://${brandDomain}/og/base.png` },
    // クローズドβ なら有効化
    // { name: 'robots', content: 'noindex, nofollow' },
  ],
});
</script>

<template>
  <div class="min-h-screen bg-background">
    <Header />
    <Hero />
    <Brand />
    <Introduction />
    <Feature />
    <Trial />
    <Footer />
  </div>
</template>
