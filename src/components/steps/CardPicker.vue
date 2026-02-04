<script setup>
import { ref } from 'vue'
import { goToStep } from '@/stores/appStore'

const isLoading = ref(false)

function pickCard() {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    goToStep(3)
  }, 1500)
}
</script>

<template>
  <div :class="['w-full flex flex-col items-center justify-center', isLoading ? 'opacity-50' : '']">
    <h2 class="font-serif text-5xl md:text-6xl mb-4">
      CHỌN <span class="text-gradient-gold italic animate-glow">LÌ XÌ</span>
    </h2>
    <p class="text-white/50 text-xs tracking-[0.3em] uppercase mb-12 animate-pulse">
      ✨ Tập trung năng lượng... ✨
    </p>

    <div class="flex gap-6 md:gap-12 flex-wrap justify-center">
      <!-- Card 1 -->
      <div 
        @click="pickCard"
        class="tarot-card w-40 h-64 md:w-56 md:h-80 bg-gradient-to-b from-red-700 via-red to-black border border-gold/50 rounded-2xl cursor-pointer shadow-2xl flex flex-col items-center justify-center group relative overflow-hidden"
      >
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-20"></div>
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
        <span class="text-6xl md:text-7xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 drop-shadow-lg">🧧</span>
        <span class="absolute bottom-4 text-xs text-gold uppercase tracking-widest font-semibold">Tụ Tài</span>
        <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
      </div>

      <!-- Card 2 -->
      <div 
        @click="pickCard"
        class="tarot-card w-40 h-64 md:w-56 md:h-80 bg-gradient-to-b from-red-700 via-red to-black border border-gold/50 rounded-2xl cursor-pointer shadow-2xl flex flex-col items-center justify-center group relative overflow-hidden -mt-10"
      >
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-20"></div>
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
        <span class="text-6xl md:text-7xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 drop-shadow-lg">🌸</span>
        <span class="absolute bottom-4 text-xs text-gold uppercase tracking-widest font-semibold">Đắc Lộc</span>
        <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
      </div>

      <!-- Card 3 -->
      <div 
        @click="pickCard"
        class="tarot-card w-40 h-64 md:w-56 md:h-80 bg-gradient-to-b from-red-700 via-red to-black border border-gold/50 rounded-2xl cursor-pointer shadow-2xl flex flex-col items-center justify-center group relative overflow-hidden"
      >
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-20"></div>
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
        <span class="text-6xl md:text-7xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 drop-shadow-lg">🐎</span>
        <span class="absolute bottom-4 text-xs text-gold uppercase tracking-widest font-semibold">Phi Mã</span>
        <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
      </div>
    </div>
  </div>
</template>
