<script setup>
import { ref, onMounted } from 'vue'

const isPlaying = ref(false)
const showOverlay = ref(true)
const audioRef = ref(null)

// Import nhạc từ assets
import musicUrl from '@/assets/music.mp3'

function startMusic() {
  if (!audioRef.value) return
  
  audioRef.value.volume = 0.5
  audioRef.value.play()
    .then(() => {
      isPlaying.value = true
      showOverlay.value = false
    })
    .catch(() => {
      showOverlay.value = false
    })
}

function toggleMusic() {
  if (!audioRef.value) return
  
  if (isPlaying.value) {
    audioRef.value.pause()
  } else {
    audioRef.value.play()
  }
  isPlaying.value = !isPlaying.value
}

onMounted(() => {
  // Thử autoplay
  if (audioRef.value) {
    audioRef.value.volume = 0.5
    audioRef.value.play()
      .then(() => {
        isPlaying.value = true
        showOverlay.value = false
      })
      .catch(() => {
        // Bị block, hiện overlay
        showOverlay.value = true
      })
  }
})
</script>

<template>
  <!-- Click to start overlay -->
  <div 
    v-if="showOverlay" 
    @click="startMusic"
    class="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center cursor-pointer"
  >
    <div class="text-center animate-pulse">
      <div class="text-6xl mb-4">📸</div>
      <h2 class="text-2xl text-gold font-serif mb-2">TET MEMORIES 2026</h2>
      <p class="text-white/70 text-sm">Nhấn vào bất kỳ đâu để bắt đầu</p>
      <div class="mt-4 text-gold/50 text-xs animate-bounce">▼ Click ▼</div>
    </div>
  </div>

  <!-- Music Player Button -->
  <div class="fixed bottom-6 right-6 z-50">
    <audio ref="audioRef" :src="musicUrl" loop></audio>
    
    <button 
      @click="toggleMusic"
      :class="[
        'w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300',
        isPlaying 
          ? 'bg-gold text-darkred animate-pulse shadow-gold/50' 
          : 'bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-gold/20 hover:border-gold'
      ]"
      :title="isPlaying ? 'Tắt nhạc' : 'Bật nhạc'"
    >
      <i :class="['fa-solid text-xl', isPlaying ? 'fa-volume-high' : 'fa-volume-xmark']"></i>
    </button>
    
    <!-- Music note animation when playing -->
    <div v-if="isPlaying" class="absolute -top-2 -left-2 pointer-events-none">
      <span class="text-gold text-xl animate-bounce">🎵</span>
    </div>
  </div>
</template>
