<template>
  <section class="max-w-6xl mx-auto px-6 py-24 border-t border-gray-100">
    <div class="flex flex-col lg:flex-row items-center gap-16">
      <div class="flex-1 flex justify-center">
        <div class="group relative">
          <div class="absolute -inset-4 bg-mint-pale rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity"></div>

          <div class="relative bg-white border border-gray-100 p-12 rounded-[3rem] shadow-sm flex flex-col items-center">
            <BrandTracc size="large" />
            <div class="mt-8 flex gap-4 items-center">
              <div class="w-10 h-10 rounded-full border-2 border-dashed border-mint-deep animate-spin-slow"></div>
              <div class="text-gray-400 font-mono text-xl">{ }</div>
              <div class="w-10 h-10 rounded-full border-2 border-dashed border-mint-deep animate-spin-slow-reverse"></div>
            </div>

            <p class="mt-6 text-xs font-bold tracking-[0.2em] text-mint-deep uppercase">The Double C / Gear</p>
          </div>
        </div>
      </div>

      <div class="flex-1">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-dark mb-8">
          名前の由来と、<br class="hidden md:block" />
          込められた想い
        </h2>

        <div class="space-y-8">
          <div>
            <div class="flex items-center gap-3 mb-2">
              <span class="w-8 h-[1px] bg-mint-deep"></span>
              <span class="text-mint-deep font-bold text-sm uppercase tracking-wider">Origin</span>
            </div>
            <h3 class="text-xl font-bold text-gray-dark mb-2">Track & Track</h3>
            <p class="text-gray-600 leading-relaxed">
              情報の「追跡（Track）」と、カンファレンスの「トラック（Track）」を掛け合わせました。
              絶え間なく流れるイベントのタイムラインを、確かなデータで支え続けることを約束します。
            </p>
          </div>

          <div>
            <div class="flex items-center gap-3 mb-2">
              <span class="w-8 h-[1px] bg-mint-deep"></span>
              <span class="text-mint-deep font-bold text-sm uppercase tracking-wider">Concept</span>
            </div>
            <h3 class="text-xl font-bold text-gray-dark mb-2">The Double C / Gear</h3>
            <p class="text-gray-600 leading-relaxed">
              末尾の「cc」は、運営とスポンサーという2つの歯車が噛み合う様子、そしてシステムを象徴するブラケット
              <code class="text-mint-deep font-bold">{ }</code> をイメージしています。 Tracc
              というシステムを介して、両者がスムーズに連携する姿を表現しました。
            </p>
          </div>
        </div>

        <div class="mt-10 p-4 border-l-4 border-mint-pale bg-gray-50 italic text-gray-500">
          「噛み合う運営とスポンサー。その中心に、Traccを。」
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.animate-spin-slow {
  animation: spin 8s linear infinite;
}
.animate-spin-slow-reverse {
  animation: spin-reverse 8s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
@keyframes spin-reverse {
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
}
</style>
