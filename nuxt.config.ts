// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', 'nuxt-svgo'],
  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { property: 'og:site_name', content: 'Tracc' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://tracc.jp' },
        { property: 'og:title', content: 'Tracc' },
        {
          property: 'og:description',
          content:
            'Traccは、カンファレンス運営チームのスポンサー対応を劇的に効率化します。煩雑な管理業務から解放され、本当に大切なことに集中できます。',
        },
        { property: 'og:image', content: 'https://tracc.jp/og/base.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap',
        },
      ],
    },
  },
  svgo: {
    autoImportPath: './assets/logo/',
  },
});
