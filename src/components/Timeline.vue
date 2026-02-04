<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentStep: { type: Number, default: 0 }
})

const steps = [
  { icon: 'fa-camera', label: 'Chụp Hình' },
  { icon: 'fa-sparkles', label: 'Gieo Quẻ' },
  { icon: 'fa-envelope-open-dollar', label: 'Chọn Lì Xì' },
  { icon: 'fa-party-horn', label: 'Kết Quả' }
]

const progressWidth = computed(() => {
  return `${(props.currentStep / (steps.length - 1)) * 100}%`
})
</script>

<template>
  <div class="w-full max-w-2xl mb-8">
    <div class="flex items-center justify-between relative">
      <!-- Progress Line Background -->
      <div class="absolute top-5 left-0 right-0 h-0.5 bg-white/10"></div>
      <!-- Progress Line Active -->
      <div class="absolute top-5 left-0 h-0.5 bg-gold transition-all duration-500" :style="{ width: progressWidth }"></div>

      <!-- Steps -->
      <div 
        v-for="(step, index) in steps" 
        :key="index"
        class="relative z-10 flex flex-col items-center"
      >
        <div 
          :class="[
            'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300',
            index < currentStep ? 'bg-gold/80 text-darkred' : '',
            index === currentStep ? 'bg-gold text-darkred shadow-lg shadow-gold/30 animate-pulse' : '',
            index > currentStep ? 'bg-white/10 border border-white/20 text-white/50' : ''
          ]"
        >
          <i v-if="index < currentStep" class="fa-solid fa-check"></i>
          <i v-else :class="['fa-solid', step.icon]"></i>
        </div>
        <span 
          :class="[
            'mt-2 text-[10px] uppercase tracking-wider',
            index <= currentStep ? 'text-gold font-semibold' : 'text-white/40'
          ]"
        >
          {{ step.label }}
        </span>
      </div>
    </div>
  </div>
</template>
