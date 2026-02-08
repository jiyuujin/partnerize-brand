<script setup lang="ts">
const { open } = useChatBot();
</script>

<template>
  <section class="max-w-6xl mx-auto px-6 py-24">
    <div class="bg-gray-dark rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden border border-white/5">
      <div class="absolute -top-24 -left-24 w-96 h-96 bg-mint-deep/5 rounded-full blur-[100px]"></div>

      <div class="relative z-10 max-w-3xl mx-auto">
        <div
          class="inline-flex items-center gap-2 px-3 py-1 bg-mint-deep/10 border border-mint-deep/20 text-mint-light rounded-full text-xs font-bold mb-8 tracking-widest uppercase"
        >
          Invite Only
        </div>

        <h2 class="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
          限られたオーガナイザーへ<br />
          最高の運営体験を
        </h2>

        <p class="text-lg text-gray-400 mb-12 leading-relaxed">
          Traccは、カンファレンスの品質維持と深いサポートを提供するため、<br class="hidden md:block" />
          不特定多数への一般公開は行わず、現在は<span class="text-white font-bold">完全招待・審査制</span>にて提供しています。
        </p>

        <div class="flex flex-col items-center gap-6">
          <button
            @click="open"
            class="group px-10 py-5 bg-white text-gray-dark rounded-2xl hover:bg-mint-pale transition-all font-bold text-xl flex items-center gap-3 shadow-2xl"
          >
            試用の相談を申し込む
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>

          <p class="text-sm text-gray-500 max-w-lg">
            ※ 各カンファレンスの規模や目的に合わせて個別に対応させていただきます。<br />
            ※ 公開用URL（スポンサー/セッション情報）は、運営が発行したリンクを通じて全ての参加者がアクセス可能です。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
