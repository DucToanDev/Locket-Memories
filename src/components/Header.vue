<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function reload() {
  location.reload()
}
</script>

<template>
  <header class="top-0 left-0 right-0 z-50">
    <div class="container mx-auto max-w-6xl px-4">
      <div class="flex items-center justify-between py-4">
        <!-- Logo -->
        <a href="#" @click.prevent="reload" class="flex items-center gap-3 group">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-gold via-amber to-yellow-500 flex items-center justify-center shadow-lg transition-all duration-300">
            <span class="text-red font-bold text-lg">T</span>
          </div>
          <div class="hidden sm:block">
            <h1 class="font-serif text-xl text-gradient-gold font-bold tracking-wide">TET Memories</h1>
            <p class="text-[9px] text-white/50 uppercase tracking-[0.3em] -mt-1">Photobooth 2026</p>
          </div>
        </a>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-8">
          <a href="#" class="text-[14px] font-semibold text-white hover:text-gold tracking-[0.15em] uppercase transition-all duration-300">Về Chúng Tôi</a>
          <span class="text-gold/40 text-xs animate-sparkle">✦</span>
          <a href="#" class="text-[14px] font-semibold text-white hover:text-gold tracking-[0.15em] uppercase transition-all duration-300">Dịch Vụ</a>
          <span class="text-gold/40 text-xs animate-sparkle">✦</span>
          <a href="#" class="text-[14px] font-semibold text-white hover:text-gold tracking-[0.15em] uppercase transition-all duration-300">Liên Hệ</a>
        </nav>

        <!-- CTA Button -->
        <div class="flex items-center gap-4">
          <button @click="reload" class="hidden sm:block btn-glow border border-gold/40 rounded-full px-5 py-2 text-xs font-bold tracking-widest text-white hover:bg-gold hover:text-red hover:border-gold transition-all duration-300">
           <i class="fa-regular fa-user"></i> Đăng Nhập
          </button>

          <!-- Mobile Menu Toggle -->
          <button @click="toggleMenu" class="relative w-10 h-10 flex items-center justify-center text-white/70 hover:text-gold transition-all duration-300 md:hidden">
            <div class="flex flex-col gap-1.5 transition-all duration-300">
              <span :class="['block w-6 h-0.5 bg-current transition-all duration-300', isMenuOpen ? 'rotate-45 translate-y-2' : '']"></span>
              <span :class="['block w-6 h-0.5 bg-current transition-all duration-300', isMenuOpen ? 'opacity-0' : '']"></span>
              <span :class="['block h-0.5 bg-current transition-all duration-300', isMenuOpen ? '-rotate-45 -translate-y-2 w-6' : 'w-4']"></span>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition name="fade">
      <div v-if="isMenuOpen" class="fixed inset-0 bg-black/95 backdrop-blur-xl z-40 pt-20">
        <div class="container mx-auto max-w-7xl px-6 py-8">
          <nav class="flex flex-col gap-6">
            <a href="#" @click="toggleMenu" class="text-2xl font-serif text-white/80 hover:text-gold transition-all duration-300 border-b border-white/10 pb-4 flex items-center justify-between group">
              <span>Về Chúng Tôi</span>
              <span class="text-gold/50 group-hover:translate-x-2 transition-transform">→</span>
            </a>
            <a href="#" @click="toggleMenu" class="text-2xl font-serif text-white/80 hover:text-gold transition-all duration-300 border-b border-white/10 pb-4 flex items-center justify-between group">
              <span>Dịch Vụ</span>
              <span class="text-gold/50 group-hover:translate-x-2 transition-transform">→</span>
            </a>
            <a href="#" @click="toggleMenu" class="text-2xl font-serif text-white/80 hover:text-gold transition-all duration-300 border-b border-white/10 pb-4 flex items-center justify-between group">
              <span>Liên Hệ</span>
              <span class="text-gold/50 group-hover:translate-x-2 transition-transform">→</span>
            </a>
          </nav>

          <div class="mt-12 pt-8 border-t border-gold/20">
            <button @click="reload(); toggleMenu();" class="w-full btn-glow bg-gradient-to-r from-gold via-amber to-yellow-500 text-red font-bold py-4 rounded-xl uppercase tracking-widest text-sm">
              ✨ Chụp Khoảnh Khắc
            </button>
          </div>

          <div class="mt-12 text-center">
            <p class="text-white/30 text-xs uppercase tracking-widest">TET Memories © 2026</p>
          </div>
        </div>
      </div>
    </Transition>
  </header>
  <a class="luta-tet-left" ><img src="https://lutaweb.com/wp-content/uploads/2021/12/cau-duoc-uoc-thay-xuan-nhu-y-trai-2.png"/></a>
<a class="luta-tet-right" ><img src="https://lutaweb.com/wp-content/uploads/2021/12/cau-duoc-uoc-thay-xuan-nhu-y-phai-2.png"/></a>
</template>
