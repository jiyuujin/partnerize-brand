export const title = 'Tracc';

// export const domain = 'partnerize-app-website.pages.dev';
export const domain = 'tracc.jp';

export const brandDomain = `brand.${domain}`;

export const surveyUrl = 'https://form-app-website.pages.dev/survey/R9x9EkhrJoZTQ9Wy9gQF';

export const surveyBotId = 'default';
export const surveyBotUrl = 'https://rocket-form.nekohack.me/loader.js';

export const slides = [
  {
    tag: 'Company',
    title: 'Company Profile',
    description: '企業情報や過去の協賛実績を一元管理。新規スポンサー獲得の営業資料としても活用できます。',
    image: '/sample/company.webp',
  },
  {
    tag: 'Sponsorship',
    title: 'Sponsorship Program',
    description: '協賛プログラムの内容を詳細に記録。ランクごとの特典や価格設定も明確に管理できます。',
    image: '/sample/sponsorship.webp',
  },
];

export const features = [
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M12 12a4 4 0 100-8 4 4 0 000 8z"/></svg>`,
    },
    title: 'ランク別特典管理',
    description: 'スポンサーランクごとの特典を一元管理。柔軟なカスタマイズが可能です。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
    },
    title: 'Slack・メール通知',
    description: '重要な更新をリアルタイムで通知。自動リマインドで対応漏れを防ぎます。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z"/></svg>`,
    },
    title: 'タスク・進捗管理',
    description: 'スポンサー対応のタスクを漏れなく管理。チーム全体でリアルタイムに進捗を共有。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20h9M12 4h9M4 12h16M4 4v16"/></svg>`,
    },
    title: '会場オペレーション管理',
    description: '搬入・設営・当日の対応内容をまとめて管理。現場の混乱を最小限に抑えます。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    },
    title: '外部公開API (Beta)',
    description: 'スポンサー情報をAPIで取得。公式サイト等との自動連携で、二重管理の手間をなくします。',
  },
  {
    icon: {
      template: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v8m-4-4h8"/></svg>`,
    },
    title: '次回向けメモ・改善',
    description: '来年の運営をスムーズにするための対応履歴や改善点を記録。確実な引き継ぎを。',
  },
];

export const useCases = [
  {
    title: '現場でのスムーズな情報参照',
    description: '搬入時間やブース位置、電源の有無など、現場で「今すぐ知りたい」情報をスマホから即座に確認。',
    imageType: 'field',
    tag: 'Operation',
  },
  {
    title: '公式サイトとの自動連携',
    description: 'APIを利用して、管理画面の情報を公式サイトへ同期。ロゴの差し替えやランク変更も、一箇所直すだけで完了します。',
    imageType: 'api',
    tag: 'Developer',
  },
  {
    title: '翌年への資産化',
    description: 'スポンサーごとの要望や注意点をログとして保存。過去の経緯を掘り起こす手間を省き、質の高いパートナーシップを。',
    imageType: 'history',
    tag: 'Management',
  },
];

export const apiInfo = {
  title: 'エンジニアに選ばれる、自由な連携',
  description:
    'Traccは単なる管理ツールではありません。OpenAPI準拠の外部APIを通じて、公式サイトや社内ツールとシームレスに連携。カンファレンスのエコシステムを自由に構築できます。',
  codeSnippet: 'const sponsors = await fetch("https://api.tracc.jp/v1/sponsorships");',
  swaggerUrl: 'https://api.tracc.jp/docs',
  note: '※ 認証にはAPIキーが必要です。詳細はSwaggerドキュメント内のAuthセクションをご確認ください。',
};

export const footerLinks = [
  {
    label: 'サービス利用規約',
    url: 'https://drive.google.com/file/d/1C2tVy1NcMkbk9r2YfflNT2CefFAdObmJ/view?usp=share_link',
  },
  {
    label: 'サイト利用規約',
    url: 'https://drive.google.com/file/d/12ZIju2fImDAzDK7kcAjFUhwWB_rKN4cr/view?usp=share_link',
  },
  {
    label: 'プライバシーポリシー',
    url: 'https://drive.google.com/file/d/1TEs7UmH_3Bp3Wf-lJ3iFjffezsv2D4E7/view?usp=share_link',
  },
  {
    label: 'API利用ガイドライン',
    url: 'https://drive.google.com/file/d/1bmWS5Y9TH7t0vD8AfShP1GQ1BvVIuF-V/view?usp=share_link',
  },
];
