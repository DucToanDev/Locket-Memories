<script setup>
defineProps({
  isOpen: Boolean,
  frames: Array,
  layout: String,
  selected: String
})

const emit = defineEmits(['close', 'select'])
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="fixed inset-0 z-50">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="emit('close')"></div>
        <div class="absolute inset-4 md:inset-10 bg-gradient-to-br from-red-900 to-red-950 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gold/30">
          <!-- Header -->
          <div class="flex items-center justify-between p-4 border-b border-gold/20">
            <h3 class="text-gold font-bold text-lg">🎨 Chọn Khung Ảnh</h3>
            <button @click="emit('close')" class="text-white/60 hover:text-white text-2xl">&times;</button>
          </div>
          
          <!-- Grid -->
          <div class="flex-1 overflow-y-auto p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <button
              v-for="(frame, index) in frames"
              :key="index"
              @click="emit('select', frame)"
              :class="[
                'group relative rounded-xl overflow-hidden border-2 transition-all hover:scale-[1.02]',
                selected === frame ? 'border-gold shadow-lg shadow-gold/30' : 'border-white/20 hover:border-gold/50'
              ]"
            >
              <img :src="`/images/${layout}/${frame}.png`" class="w-full h-auto object-contain" :alt="frame">
              <div v-if="selected === frame" class="absolute top-2 right-2 bg-gold text-red text-xs font-bold px-2 py-1 rounded">✓ Đang chọn</div>
              <div class="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-2 text-center opacity-0 group-hover:opacity-100 transition-opacity">{{ frame }}</div>
            </button>
          </div>
          
          <!-- Footer -->
          <div class="p-4 border-t border-gold/20 text-center">
            <span class="text-white/50 text-sm">Nhấn vào khung để chọn</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
