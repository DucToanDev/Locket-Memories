<script setup>
import { ref, computed, onMounted } from 'vue'
import { appState, LayoutConfig, FrameConfig, setLayout, setFrame, addPhoto, resetPhotos, goToStep, setFinalImage, isReadyToProcess } from '@/stores/appStore'
import FrameModal from '../FrameModal.vue'

const videoRef = ref(null)
const fileInputRef = ref(null)
const isCountingDown = ref(false)
const countdownNumber = ref(3)
const showFlash = ref(false)
const frameModalOpen = ref(false)
const isMirrored = ref(true) // Mặc định bật mirror

// Computed aspect ratio từ LayoutConfig - tính chính xác như processAndNext
const previewAspectRatio = computed(() => {
  // 2x2 cần aspect ratio khác
  if (appState.layout === '2x2') {
    return '350/500'
  }
  const config = LayoutConfig[appState.layout]
  const pW = (config.width - config.padding * 2 - (config.cols - 1) * config.gap) / config.cols
  const pH = pW // 1:1 aspect ratio
  const totalPhotosHeight = config.rows * pH + (config.rows - 1) * config.gap
  const footerSpace = 100
  const totalHeight = totalPhotosHeight + config.padding * 2 + footerSpace
  return `${config.width}/${totalHeight}`
})

// Computed grid position style - giá trị chuẩn cho từng layout
const gridPositionStyle = computed(() => {
  if (appState.layout === '1x4') {
    return {
      top: '1.7%',
      left: '6.1%',
      right: '6.1%',
      height: '69.2%',
      gap: '5px'
    }
  } else if (appState.layout === '2x2') {
    return {
      top: '2.3%',
      left: '3.8%',
      right: '3.8%',
      height: '87.2%',
      gap: '5px'
    }
  } else {
    // 1x1: Ước tính tương tự
    return {
     top: '4%',
    left: '4%',
    right: '4%',
    height: '60%',
    gap: '0px'  
    }
  }
})

// Start camera on mount
onMounted(() => {
  startCamera()
})

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
    })
    if (videoRef.value) {
      videoRef.value.srcObject = stream
    }
  } catch (e) {
    alert('Không tìm thấy Camera! Vui lòng cho phép truy cập.')
  }
}

async function startSequence() {
  if (appState.isCapturing || appState.photos.length >= appState.maxPhotos) return
  
  appState.isCapturing = true
  const needed = appState.maxPhotos - appState.photos.length
  
  for (let i = 0; i < needed; i++) {
    await runCountdown()
    capture()
    await new Promise(r => setTimeout(r, 1000))
  }
  appState.isCapturing = false
}

function runCountdown() {
  return new Promise(resolve => {
    isCountingDown.value = true
    countdownNumber.value = 3
    
    const interval = setInterval(() => {
      countdownNumber.value--
      if (countdownNumber.value <= 0) {
        clearInterval(interval)
        isCountingDown.value = false
        resolve()
      }
    }, 1000)
  })
}

function captureManual() {
  if (appState.photos.length >= appState.maxPhotos) {
    alert('Đã chụp đủ ảnh! Bấm Reset để chụp lại.')
    return
  }
  capture()
}

function capture() {
  const video = videoRef.value
  if (!video) return
  
  const canvas = document.createElement('canvas')
  const size = Math.min(video.videoWidth, video.videoHeight)
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  
  const sx = (video.videoWidth - size) / 2
  const sy = (video.videoHeight - size) / 2
  
  // Lật ảnh ngang nếu đang bật mirror
  if (isMirrored.value) {
    ctx.translate(size, 0)
    ctx.scale(-1, 1)
  }
  
  ctx.drawImage(video, sx, sy, size, size, 0, 0, size, size)
  
  // Flash effect
  showFlash.value = true
  setTimeout(() => showFlash.value = false, 150)
  
  addPhoto(canvas.toDataURL('image/jpeg', 0.9))
}

function handleUpload(event) {
  const file = event.target.files[0]
  if (!file) return
  
  const reader = new FileReader()
  reader.onload = (e) => {
    addPhoto(e.target.result)
  }
  reader.readAsDataURL(file)
}

function triggerUpload() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      // Tự động cắt ảnh thành 1:1
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const size = Math.min(img.width, img.height)
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        // Cắt từ giữa ảnh
        const sx = (img.width - size) / 2
        const sy = (img.height - size) / 2
        ctx.drawImage(img, sx, sy, size, size, 0, 0, size, size)
        addPhoto(canvas.toDataURL('image/jpeg', 0.9))
      }
      img.src = ev.target.result
    }
    reader.readAsDataURL(file)
  }
  input.click()
}

function handleLayoutChange(type) {
  setLayout(type)
}

function selectFrame(frameName) {
  setFrame(frameName)
  frameModalOpen.value = false
}

async function processAndNext() {
  const canvas = document.getElementById('process-canvas')
  const ctx = canvas.getContext('2d')
  const config = LayoutConfig[appState.layout]
  
  const pW = (config.width - config.padding * 2 - (config.cols - 1) * config.gap) / config.cols
  const pH = pW
  const totalH = config.rows * pH + (config.rows - 1) * config.gap + config.padding * 2 + 100
  
  canvas.width = config.width
  canvas.height = totalH
  
  // 1. Vẽ background trắng
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  // 2. Vẽ photos TRƯỚC
  for (let i = 0; i < appState.photos.length; i++) {
    const row = Math.floor(i / config.cols)
    const col = i % config.cols
    const x = config.padding + col * (pW + config.gap)
    const y = config.padding + row * (pH + config.gap)
    
    const img = await loadImage(appState.photos[i])
    ctx.drawImage(img, 0, 0, img.width, img.height, x, y, pW, pH)
  }
  
  // 3. Vẽ khung SAU (đè lên ảnh)
  const frameImg = await loadImage(appState.frameImage)
  ctx.drawImage(frameImg, 0, 0, canvas.width, canvas.height)
  
  // 4. Footer (không cần vì đã có trong khung)
  
  setFinalImage(canvas.toDataURL('image/png'))
  goToStep(1)
}

// Debug: Xem trước kết quả canvas trong cửa sổ mới
async function testPreview() {
  const canvas = document.getElementById('process-canvas')
  const ctx = canvas.getContext('2d')
  const config = LayoutConfig[appState.layout]
  
  const pW = (config.width - config.padding * 2 - (config.cols - 1) * config.gap) / config.cols
  const pH = pW
  const totalH = config.rows * pH + (config.rows - 1) * config.gap + config.padding * 2 + 100
  
  canvas.width = config.width
  canvas.height = totalH
  
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  for (let i = 0; i < appState.photos.length; i++) {
    const row = Math.floor(i / config.cols)
    const col = i % config.cols
    const x = config.padding + col * (pW + config.gap)
    const y = config.padding + row * (pH + config.gap)
    
    const img = await loadImage(appState.photos[i])
    ctx.drawImage(img, 0, 0, img.width, img.height, x, y, pW, pH)
  }
  
  const frameImg = await loadImage(appState.frameImage)
  ctx.drawImage(frameImg, 0, 0, canvas.width, canvas.height)
  
  // Mở cửa sổ mới để xem kết quả
  const win = window.open('', '_blank')
  win.document.write(`<img src="${canvas.toDataURL('image/png')}" style="max-width:100%;border:1px solid #ccc">`)
  win.document.title = 'Test Preview'
}

function loadImage(src) {
  return new Promise(resolve => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.src = src
  })
}
</script>

<template>
  <div class="w-full max-w-6xl flex flex-col md:flex-row gap-6 h-fit md:h-[80vh]">
    <!-- Left Sidebar -->
    <div class="w-full md:w-72 glass rounded-2xl p-6 flex flex-col gap-6 shrink-0 h-full order-2 md:order-1">
      <!-- Layout Selector -->
      <div>
        <label class="text-[12px] text-gold uppercase tracking-widest font-bold mb-3 block">1. Chọn Layout Ảnh</label>
        <div class="grid grid-cols-2 gap-2">
          <button 
            @click="handleLayoutChange('1x1')"
            :class="['layout-btn p-3 border border-white/20 rounded hover:bg-gold/10 text-xs flex flex-col items-center gap-2', appState.layout === '1x1' ? 'ring-1 ring-gold bg-gold/10' : '']"
          >
            <div class="w-4 h-5 border bg-white"></div>
            1x1
          </button>
          <button 
            @click="handleLayoutChange('1x4')"
            :class="['layout-btn p-3 border border-white/20 rounded hover:bg-gold/10 text-xs flex flex-col items-center gap-2', appState.layout === '1x4' ? 'ring-1 ring-gold bg-gold/10' : '']"
          >
            <div class="flex flex-col gap-[1px]">
              <div class="w-2 h-2 bg-white"></div>
              <div class="w-2 h-2 bg-white"></div>
              <div class="w-2 h-2 bg-white"></div>
            </div>
            1x4-Cut Strip
          </button>
          <button 
            @click="handleLayoutChange('2x2')"
            :class="['layout-btn p-3 border border-white/20 rounded hover:bg-gold/10 text-xs flex flex-col items-center gap-2', appState.layout === '2x2' ? 'ring-1 ring-gold bg-gold/10' : '']"
          >
            <div class="grid grid-cols-2 gap-[1px]">
              <div class="w-2 h-2 bg-white"></div>
              <div class="w-2 h-2 bg-white"></div>
              <div class="w-2 h-2 bg-white"></div>
              <div class="w-2 h-2 bg-white"></div>
            </div>
            2x2 
          </button>
        </div>
      </div>

      <!-- Frame Selector -->
      <div>
        <label class="text-[12px] text-gold uppercase tracking-widest font-bold mb-3 block">2. Chọn Khung Ảnh</label>
        <button 
          @click="frameModalOpen = true"
          class="w-full p-2 border border-gold/50 rounded-lg hover:bg-gold/10 transition-all flex items-center gap-3"
        >
          <img :src="appState.frameImage" class="w-12 h-16 object-contain rounded" alt="Khung">
          <div class="text-left flex-1">
            <span class="text-white text-xs font-medium block">Đổi khung</span>
            <span class="text-white/50 text-[10px]">{{ appState.frameName }}</span>
          </div>
          <span class="text-gold">→</span>
        </button>
      </div>

      <!-- Upload -->
      <div class="mt-auto pt-4 border-t border-white/10">
        <input type="file" ref="fileInputRef" accept="image/*" class="hidden" @change="handleUpload">
        <button @click="triggerUpload" class="w-full py-3 border border-dashed border-white/30 rounded text-xs hover:bg-white/5 flex items-center justify-center gap-2 text-white/60">
          <i class="fa-regular fa-folder-open"></i> Tải ảnh có sẵn từ máy
        </button>
      </div>
    </div>

    <!-- Camera View -->
    <div class="flex-1 glass mb-glass rounded-2xl md:p-4 flex flex-col items-center relative overflow-hidden order-1 md:order-2">
      <div class="relative w-full max-w-[500px] aspect-square bg-black rounded-10xl overflow-hidden">
        <video ref="videoRef" autoplay playsinline :class="['w-full h-full object-cover', isMirrored ? 'mirror' : '']"></video>
        
        <div class="absolute inset-0 pointer-events-none z-10 border-[12px] border-gold transition-all duration-300 rounded-10xl"></div>
          <button @click="isMirrored = !isMirrored" :title="isMirrored ? 'Tắt lật cam' : 'Bật lật cam'" :class="['w-12 h-12 rounded-full border transition-all duration-300 flex items-center justify-center group', isMirrored ? 'bg-gold/30 border-gold' : 'bg-white/10 border-white/20 hover:bg-white/20']">
          <svg class="w-5 h-5" :class="isMirrored ? 'text-gold' : 'text-white/70'" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
        </button>
        
        <!-- Countdown -->
        <div v-if="isCountingDown" class="absolute inset-0 flex items-center justify-center pointer-events-none z-20 bg-black/40 backdrop-blur-sm">
          <span class="text-9xl font-black text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.8)] animate-pulse">{{ countdownNumber }}</span>
        </div>
        
        <!-- Flash -->
        <div :class="['absolute inset-0 bg-white pointer-events-none z-50 transition-opacity rounded-10xl', showFlash ? 'opacity-100' : 'opacity-0']"></div>
      </div>

      <!-- Controls -->
      <div class="flex items-center justify-center gap-6 mt-4 py-2">
        <button @click="resetPhotos" title="Chụp lại" class="w-12 h-12 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:border-gold/50 transition-all duration-300 flex items-center justify-center group">
          <svg class="w-5 h-5 text-white/70 group-hover:text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>

        <button @click="startSequence" title="Chụp tự động" class="w-20 h-20 rounded-full bg-white border-4 border-gold shadow-[0_0_30px_rgba(255,215,0,0.4)] hover:scale-105 active:scale-95 transition-transform flex items-center justify-center relative">
          <div class="w-14 h-14 bg-red rounded-full"></div>
          <div class="absolute -bottom-6 text-[9px] text-white/50 uppercase tracking-wider">Auto</div>
        </button>

        <button @click="captureManual" title="Chụp ngay" class="w-12 h-12 rounded-full bg-gold/20 border border-gold/40 hover:bg-gold/30 hover:border-gold transition-all duration-300 flex items-center justify-center group">
          <svg class="w-5 h-5 text-gold group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>

      
      </div>
    </div>

    <!-- Preview Sidebar -->
    <div class="w-full md:w-48 glass rounded-2xl p-4 flex flex-col shrink-0 order-3 overflow-hidden">
      <div class="relative w-full flex-1 min-h-0 overflow-auto">
        <div class="relative w-full" :style="{ aspectRatio: previewAspectRatio }">
        <!-- Photo Grid - positioned within frame area -->
        <div 
          :class="['absolute rounded grid transition-all overflow-hidden', `grid-${appState.layout}`]"
          :style="gridPositionStyle"
        >
          <div 
            v-for="i in appState.maxPhotos" 
            :key="i" 
            class="w-full h-full flex items-center justify-center overflow-hidden relative bg-black"
          >
            <img v-if="appState.photos[i-1]" :src="appState.photos[i-1]" class="w-full h-full object-cover">
            <span v-else class="text-white/50 text-xs bg-black/30 px-2 py-1 rounded">{{ i }}</span>
          </div>
        </div>
        <!-- Frame Overlay - on top -->
        <div 
          class="absolute inset-0 pointer-events-none z-10 bg-contain bg-no-repeat"
          :style="{ backgroundImage: `url('${appState.frameImage}')` }"
        ></div>
        </div>
      </div>

      <div class="mt-auto space-y-2 pt-4 shrink-0">
        <button 
          @click="processAndNext" 
          :disabled="!isReadyToProcess"
          :class="['w-full py-3 bg-gold text-red font-bold text-xs rounded shadow-lg', !isReadyToProcess ? 'opacity-50 cursor-not-allowed' : '']"
        >
          {{ isReadyToProcess ? 'XONG (Bấm để tiếp tục)' : 'Chụp đủ ảnh để tiếp tục' }}
        </button>
      </div>
    </div>

    <!-- Frame Modal -->
    <FrameModal 
      :is-open="frameModalOpen" 
      :frames="FrameConfig[appState.layout]"
      :layout="appState.layout"
      :selected="appState.frameName"
      @close="frameModalOpen = false"
      @select="selectFrame"
    />
  </div>
</template>

<style scoped>
.rounded-10xl {
  border-radius: 3.5rem;
}
</style>