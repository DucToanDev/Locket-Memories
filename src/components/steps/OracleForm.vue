<script setup>
import { ref } from 'vue'
import { appState, setInputs, goToStep } from '@/stores/appStore'
import { generateTetWish } from '@/services/aiService'
import { INPUT_CONFIG } from '@/config/inputConfig'

const inp1 = ref('')
const inp2 = ref('')
const inp3 = ref('')
const isLoading = ref(false)
const errorMsg = ref('')

async function submitForm() {
  if (!inp1.value || !inp2.value || !inp3.value) {
    errorMsg.value = 'Vui lòng nhập đầy đủ 3 thông tin!'
    return
  }
  
  errorMsg.value = ''
  isLoading.value = true
  appState.isGenerating = true
  
  try {
    setInputs({ v1: inp1.value, v2: inp2.value, v3: inp3.value })
    
    const result = await generateTetWish(inp1.value, inp2.value, inp3.value)
    appState.aiWish = result.wish
    appState.luckyNumber = result.luckyNumber
    appState.numberExplanation = result.numberExplanation
    appState.luckyColor = result.luckyColor
    
    goToStep(2)
  } catch (error) {
    console.error('Error:', error)
    errorMsg.value = 'Có lỗi xảy ra! Đang thử lại...'
  } finally {
    isLoading.value = false
    appState.isGenerating = false
  }
}
</script>

<template>
  <div class="w-full max-w-6xl flex flex-col md:flex-row items-center gap-12 md:gap-20">
    <div class="flex-1 text-center md:text-left">
      <span class="text-gradient-gold text-sm tracking-[0.4em] uppercase font-bold block mb-3">✧ AI Tạo Lời Chúc ✧</span>
      <h1 class="font-serif text-6xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-br from-yellow-200 via-gold to-amber drop-shadow-lg pt-3 pb-2">
        LỜI CHÚC
      </h1>
      <h1 class="font-display text-5xl md:text-6xl text-white/90 font-light italic mt-2">
        ĐỘC BẢN
      </h1>
      <p class="mt-8 text-white/60 text-lg font-light border-l-2 border-gold/50 pl-6 max-w-lg mx-auto md:mx-0 backdrop-blur-sm">
        "Nhập 3 thông tin để AI tạo lời chúc Tết độc nhất, 'chạm' đến trái tim người nhận!"
      </p>
    </div>

    <div class="flex-1 w-full max-w-md glass-gold p-8 rounded-3xl shadow-2xl relative group corner-decor">
      <div class="absolute -inset-1 bg-gradient-to-r from-gold via-amber to-red rounded-3xl blur-xl opacity-20 group-hover:opacity-50 transition duration-1000 animate-pulse"></div>
      <div class="relative space-y-5">
        <!-- Input 1 - Lấy từ config -->
        <div>
          <label class="text-[11px] uppercase text-gradient-gold tracking-widest mb-2 block font-semibold">
            <i :class="['fa-solid', INPUT_CONFIG.input1.icon, 'mr-1']"></i> {{ INPUT_CONFIG.input1.label }}
          </label>
          <input 
            v-model="inp1"
            type="text" 
            :placeholder="INPUT_CONFIG.input1.placeholder"
            class="input-fancy w-full bg-black/30 border border-gold/30 rounded-xl p-4 text-white placeholder-white/30 focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none"
            :disabled="isLoading"
          />
        </div>
        
        <!-- Input 2 - Lấy từ config -->
        <div>
          <label class="text-[11px] uppercase text-gradient-gold tracking-widest mb-2 block font-semibold">
            <i :class="['fa-solid', INPUT_CONFIG.input2.icon, 'mr-1']"></i> {{ INPUT_CONFIG.input2.label }}
          </label>
          <input 
            v-model="inp2"
            type="text" 
            :placeholder="INPUT_CONFIG.input2.placeholder"
            class="input-fancy w-full bg-black/30 border border-gold/30 rounded-xl p-4 text-white placeholder-white/30 focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none"
            :disabled="isLoading"
          />
        </div>
        
        <!-- Input 3 - Lấy từ config -->
        <div>
          <label class="text-[11px] uppercase text-gradient-gold tracking-widest mb-2 block font-semibold">
            <i :class="['fa-solid', INPUT_CONFIG.input3.icon, 'mr-1']"></i> {{ INPUT_CONFIG.input3.label }}
          </label>
          <input 
            v-model="inp3"
            type="text" 
            :placeholder="INPUT_CONFIG.input3.placeholder"
            class="input-fancy w-full bg-black/30 border border-gold/30 rounded-xl p-4 text-white placeholder-white/30 focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none"
            :disabled="isLoading"
          />
        </div>

        <!-- Error Message -->
        <div v-if="errorMsg" class="text-red-400 text-sm text-center bg-red-500/10 rounded-lg p-2">
          {{ errorMsg }}
        </div>

        <button 
          @click="submitForm"
          :disabled="isLoading"
          :class="[
            'btn-glow w-full mt-4 bg-gradient-to-r from-gold via-amber to-yellow-500 text-red font-bold py-4 rounded-xl uppercase tracking-widest transition-all duration-300 shadow-lg flex items-center justify-center gap-3',
            isLoading ? 'opacity-70 cursor-wait' : 'hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,215,0,0.5)]'
          ]"
        >
          <template v-if="isLoading">
            <i class="fa-solid fa-spinner fa-spin"></i>
            <span>AI đang tạo lời chúc...</span>
          </template>
          <template v-else>
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            <span>Tạo Lời Chúc Bằng AI</span>
          </template>
        </button>
      </div>
    </div>
  </div>
</template>
