<script setup lang="ts">
import { slides as rawSlides } from '@/utils/constants';
import { ref, onMounted, onUnmounted } from 'vue';

interface Slide {
  title: string;
  description: string;
  image: string;
  tag: string;
}

const slides: Slide[] = rawSlides;

const currentIndex = ref(0);
const direction = ref('next');
let timer: ReturnType<typeof setInterval> | null = null;

function setSlide(newIndex: number, dir: 'next' | 'prev') {
  direction.value = dir;
  currentIndex.value = newIndex;
}

function nextSlide() {
  const nextIndex = (currentIndex.value + 1) % slides.length;
  setSlide(nextIndex, 'next');
}

function prevSlide() {
  const prevIndex = (currentIndex.value - 1 + slides.length) % slides.length;
  setSlide(prevIndex, 'prev');
}

function startTimer() {
  timer = setInterval(nextSlide, 5000);
}

function resetTimer() {
  if (timer !== null) {
    clearInterval(timer);
  }
  startTimer();
}

onMounted(function () {
  startTimer();
});

onUnmounted(function () {
  if (timer !== null) {
    clearInterval(timer);
  }
});
</script>

<template>
  <section class="max-w-6xl mx-auto px-6 py-20 border-t border-gray-100 overflow-hidden">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-dark mb-4">プロダクト紹介</h2>
      <p class="text-lg text-gray-600">最新の活動内容をスライドでご紹介します</p>
    </div>

    <div class="relative flex items-center justify-center w-full group">
      <button
        class="hidden md:flex items-center justify-center w-12 h-12 text-mint-deep hover:bg-mint-pale rounded-full transition-all duration-300 z-10 shrink-0"
        @click="
          prevSlide();
          resetTimer();
        "
        aria-label="前へ"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <div class="relative w-full max-w-4xl h-[480px] md:h-[520px] mx-auto overflow-hidden">
        <Transition :name="direction === 'next' ? 'slide-next' : 'slide-prev'">
          <div :key="currentIndex" class="absolute inset-0 flex flex-col items-center">
            <h3 class="text-2xl font-bold text-gray-dark mb-6 group-hover:text-mint-deep transition-colors">
              {{ slides[currentIndex]?.title }}
            </h3>

            <div class="w-full aspect-video bg-mint-pale rounded-2xl border border-mint/10 overflow-hidden relative shadow-sm mb-8">
              <img :src="slides[currentIndex]?.image" :alt="slides[currentIndex]?.title" class="w-full h-full object-contain p-4" />
              <span
                class="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold text-mint-deep rounded uppercase tracking-wider shadow-sm"
              >
                {{ slides[currentIndex]?.tag }}
              </span>
            </div>

            <p class="text-gray-600 text-center leading-relaxed max-w-2xl px-6">
              {{ slides[currentIndex]?.description }}
            </p>
          </div>
        </Transition>
      </div>

      <button
        class="hidden md:flex items-center justify-center w-12 h-12 text-mint-deep hover:bg-mint-pale rounded-full transition-all duration-300 z-10 shrink-0"
        @click="
          nextSlide();
          resetTimer();
        "
        aria-label="次へ"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 md:hidden pointer-events-none">
        <button @click="prevSlide()" class="p-2 bg-white/80 rounded-full shadow pointer-events-auto text-mint-deep">&#10094;</button>
        <button @click="nextSlide()" class="p-2 bg-white/80 rounded-full shadow pointer-events-auto text-mint-deep">&#10095;</button>
      </div>
    </div>

    <div class="flex justify-center gap-3 mt-10">
      <button
        v-for="(_, i) in slides"
        :key="i"
        @click="
          setSlide(i, i > currentIndex ? 'next' : 'prev');
          resetTimer();
        "
        :class="[
          'w-2 h-2 rounded-full transition-all duration-300',
          currentIndex === i ? 'bg-mint-deep w-6' : 'bg-gray-200 hover:bg-mint/40',
        ]"
      />
    </div>
  </section>
</template>

<style scoped>
.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-next-enter-from {
  transform: translateX(30px);
  opacity: 0;
}
.slide-next-leave-to {
  transform: translateX(-30px);
  opacity: 0;
}

.slide-prev-enter-from {
  transform: translateX(-30px);
  opacity: 0;
}
.slide-prev-leave-to {
  transform: translateX(30px);
  opacity: 0;
}
</style>
