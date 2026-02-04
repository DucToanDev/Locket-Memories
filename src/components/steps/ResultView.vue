<script setup>
import { ref, computed } from 'vue'
import { appState } from '@/stores/appStore'
import QRCode from 'qrcode'

const isGeneratingCard = ref(false)
const show3DCard = ref(false)
const cardDataUrl = ref('')

function download() {
  const link = document.createElement('a')
  link.download = 'TET-Memories-2026.png'
  link.href = appState.finalImageBase64
  link.click()
}

function reload() {
  location.reload()
}

function copyWish() {
  navigator.clipboard.writeText(appState.aiWish)
  alert('Đã copy lời chúc!')
}

function shareWish() {
  if (navigator.share) {
    navigator.share({
      title: 'Lời chúc Tết 2026',
      text: appState.aiWish,
    })
  } else {
    copyWish()
  }
}

// Tạo thiệp có QR code
async function downloadCard() {
  isGeneratingCard.value = true
  
  try {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    // Kích thước thiệp vuông như mẫu
    canvas.width = 1000
    canvas.height = 1000
    
    // Background đỏ Tết
    ctx.fillStyle = '#C41E3A'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    // Vẽ các chi tiết trang trí
    drawDecorations(ctx, canvas.width, canvas.height)
    
    // Title "TẾT" lớn ở giữa trái
    ctx.fillStyle = '#FFD700'
    ctx.font = 'bold 180px serif'
    ctx.textAlign = 'center'
    ctx.fillText('TẾT', 350, 480)
    
    // Text dọc bên trái
    ctx.save()
    ctx.translate(80, 350)
    ctx.rotate(-Math.PI / 2)
    ctx.font = 'bold 28px sans-serif'
    ctx.fillStyle = '#FFD700'
    ctx.textAlign = 'center'
    ctx.fillText('CHÚC MỪNG NĂM MỚI', 0, 0)
    ctx.restore()
    
    // Text dọc bên phải
    ctx.save()
    ctx.translate(canvas.width - 80, 650)
    ctx.rotate(Math.PI / 2)
    ctx.font = 'bold 28px sans-serif'
    ctx.fillStyle = '#FFD700'
    ctx.textAlign = 'center'
    ctx.fillText('AN KHANG THỊNH VƯỢNG', 0, 0)
    ctx.restore()
    
    // Text năm
    ctx.fillStyle = '#FFD700'
    ctx.font = 'bold 48px serif'
    ctx.textAlign = 'center'
    ctx.fillText('2026', 350, 580)
    
    // Lời chúc - hiển thị đầy đủ
    ctx.font = 'italic 20px serif'
    ctx.fillStyle = '#FFFFFF'
    // Hiển thị toàn bộ lời chúc
    const wishLines = wrapText(ctx, appState.aiWish, 550, 20)
    // Tính vị trí bắt đầu để căn giữa theo chiều dọc trong vùng còn lại
    const startY = 620
    wishLines.forEach((line, i) => {
      ctx.fillText(line, 350, startY + i * 26)
    })
    
    // Tạo QR code chứa ảnh photobooth (dưới dạng base64 URL)
    const qrDataUrl = await generateQRCode()
    const qrImg = new Image()
    qrImg.src = qrDataUrl
    await new Promise(resolve => { qrImg.onload = resolve })
    
    // Vẽ QR code góc dưới phải
    const qrSize = 180
    const qrX = canvas.width - qrSize - 80
    const qrY = canvas.height - qrSize - 80
    
    // Background trắng cho QR
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20)
    ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize)
    
    // Label QR
    ctx.fillStyle = '#C41E3A'
    ctx.font = 'bold 14px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Quét để xem ảnh Photobooth', qrX + qrSize/2, qrY + qrSize + 25)
    
    // Lucky info góc dưới trái
    ctx.fillStyle = '#FFD700'
    ctx.font = 'bold 18px sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText(`🎯 Số may mắn: ${appState.luckyNumber}`, 80, canvas.height - 100)
    ctx.fillText(`🎨 ${appState.luckyColor.name}`, 80, canvas.height - 70)
    
    // Save card data url for 3D preview
    cardDataUrl.value = canvas.toDataURL('image/png')
    
    // Download
    const link = document.createElement('a')
    link.download = 'Thiep-Tet-2026.png'
    link.href = cardDataUrl.value
    link.click()
    
  } catch (error) {
    console.error('Error generating card:', error)
    alert('Có lỗi khi tạo thiệp!')
  } finally {
    isGeneratingCard.value = false
  }
}

// Vẽ trang trí Tết
function drawDecorations(ctx, w, h) {
  ctx.fillStyle = 'rgba(255, 215, 0, 0.3)'
  
  // Hoa mai góc trên trái
  for (let i = 0; i < 8; i++) {
    const x = 100 + Math.random() * 200
    const y = 50 + Math.random() * 150
    ctx.beginPath()
    ctx.arc(x, y, 8 + Math.random() * 8, 0, Math.PI * 2)
    ctx.fill()
  }
  
  // Hoa mai góc trên phải
  for (let i = 0; i < 8; i++) {
    const x = w - 100 - Math.random() * 200
    const y = 50 + Math.random() * 150
    ctx.beginPath()
    ctx.arc(x, y, 8 + Math.random() * 8, 0, Math.PI * 2)
    ctx.fill()
  }
  
  // Đèn lồng
  ctx.fillStyle = '#FFD700'
  ctx.font = '40px serif'
  ctx.fillText('🏮', 200, 200)
  ctx.fillText('🏮', w - 200, 200)
  ctx.fillText('🧧', 150, 800)
  ctx.fillText('🎊', w - 150, 300)
}

// Upload ảnh lên Catbox.moe (free, không cần API key)
async function uploadToCatbox(base64Image) {
  try {
    // Chuyển base64 thành Blob
    const response = await fetch(base64Image)
    const blob = await response.blob()
    
    // Tạo form data
    const formData = new FormData()
    formData.append('reqtype', 'fileupload')
    formData.append('fileToUpload', blob, 'photobooth.png')
    
    // Upload lên Catbox
    const uploadResponse = await fetch('https://catbox.moe/user/api.php', {
      method: 'POST',
      body: formData
    })
    
    if (uploadResponse.ok) {
      const imageUrl = await uploadResponse.text()
      return imageUrl.trim() // Link ảnh: https://files.catbox.moe/xxxxx.png
    }
    throw new Error('Upload failed')
  } catch (error) {
    console.error('Catbox upload error:', error)
    return null
  }
}

// Tạo QR code chứa link ảnh từ Catbox
async function generateQRCode() {
  try {
    // Upload ảnh lên Catbox
    const imageUrl = await uploadToCatbox(appState.finalImageBase64)
    
    if (imageUrl && imageUrl.startsWith('http')) {
      // QR code chứa link ảnh trực tiếp
      return await QRCode.toDataURL(imageUrl, {
        width: 200,
        margin: 1,
        color: {
          dark: '#C41E3A',
          light: '#FFFFFF'
        }
      })
    }
  } catch (error) {
    console.error('QR generation error:', error)
  }
  
  // Fallback: QR chứa lời chúc nếu upload thất bại
  const fallbackContent = `TET MEMORIES 2026\n${appState.aiWish}\nSố may mắn: ${appState.luckyNumber}`
  return await QRCode.toDataURL(fallbackContent, {
    width: 200,
    margin: 1,
    color: {
      dark: '#C41E3A',
      light: '#FFFFFF'
    }
  })
}

// Helper: wrap text
function wrapText(ctx, text, maxWidth, fontSize) {
  const words = text.split(' ')
  const lines = []
  let currentLine = ''
  
  words.forEach(word => {
    const testLine = currentLine + word + ' '
    const metrics = ctx.measureText(testLine)
    if (metrics.width > maxWidth && currentLine !== '') {
      lines.push(currentLine.trim())
      currentLine = word + ' '
    } else {
      currentLine = testLine
    }
  })
  lines.push(currentLine.trim())
  return lines
}

// Xem thiệp 3D
async function view3DCard() {
  if (!cardDataUrl.value) {
    await downloadCard()
  }
  show3DCard.value = true
}
</script>

<template>
  <div class="w-full max-w-6xl flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
    <!-- Result Image -->
    <div class="w-full lg:w-2/5 flex justify-center">
      <div class="relative rounded-lg shadow-[0_0_50px_rgba(255,215,0,0.2)] transform rotate-1 hover:rotate-0 transition duration-500 bg-white p-2">
        <img :src="appState.finalImageBase64" class="w-full h-auto max-w-sm rounded shadow-inner" alt="Photobooth Strip" />
      </div>
    </div>

    <!-- Result Content -->
    <div class="w-full lg:w-3/5 space-y-6 text-left">
      <div>
        <span class="text-xs text-gold/60 uppercase tracking-[0.3em]">✨ Lời Chúc Từ AI ✨</span>
        <h2 class="font-serif text-4xl md:text-5xl text-white mt-2">
          LỜI CHÚC <span class="italic text-gold">ĐỘC BẢN</span>
        </h2>
      </div>

      <!-- AI Wish -->
      <div class="glass-gold p-6 rounded-2xl relative">
        <div class="absolute -top-3 left-4 text-gold text-4xl">"</div>
        <p class="text-xl md:text-2xl font-light text-white italic leading-relaxed pl-4">
          {{ appState.aiWish }}
        </p>
        <div class="absolute -bottom-3 right-4 text-gold text-4xl">"</div>
      </div>

      <!-- Lucky Info -->
      <div class="grid grid-cols-2 gap-4">
        <div class="glass p-4 rounded-xl">
          <div class="text-center">
            <div class="text-[10px] uppercase text-white/40 mb-1">Số may mắn</div>
            <div class="text-4xl font-serif text-gold">{{ appState.luckyNumber }}</div>
          </div>
          <p v-if="appState.numberExplanation" class="text-xs text-white/60 italic mt-3 border-t border-white/10 pt-3">
            <i class="fa-solid fa-lightbulb text-gold mr-1"></i>
            {{ appState.numberExplanation }}
          </p>
        </div>
        
        <div class="glass p-4 rounded-xl">
          <div class="text-center">
            <div class="text-[10px] uppercase text-white/40 mb-1">Màu hợp mệnh</div>
            <div class="flex items-center justify-center gap-2">
              <span class="w-8 h-8 rounded-full shadow-lg" :style="{ backgroundColor: appState.luckyColor.hex }"></span>
              <span class="text-lg font-serif text-white">{{ appState.luckyColor.name }}</span>
            </div>
          </div>
          <p v-if="appState.luckyColor.explanation" class="text-xs text-white/60 italic mt-3 border-t border-white/10 pt-3">
            <i class="fa-solid fa-palette text-gold mr-1"></i>
            {{ appState.luckyColor.explanation }}
          </p>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-wrap gap-3 pt-4">
        <button 
          @click="download"
          class="flex-1 min-w-[100px] bg-gradient-to-r from-gold via-amber to-yellow-500 text-red font-bold py-3 rounded-xl uppercase tracking-widest hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] transition-all duration-300 shadow-lg text-xs flex items-center justify-center gap-2"
        >
          <i class="fa-solid fa-image"></i> Ảnh
        </button>
        <button 
          @click="downloadCard"
          :disabled="isGeneratingCard"
          :class="[
            'btn-glow flex-1 min-w-[100px] bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white font-bold py-3 rounded-xl uppercase tracking-widest transition-all duration-300 shadow-lg text-xs flex items-center justify-center gap-2',
            isGeneratingCard ? 'opacity-70 cursor-wait' : 'hover:shadow-[0_0_40px_rgba(255,0,0,0.3)]'
          ]"
        >
          <i :class="['fa-solid', isGeneratingCard ? 'fa-spinner fa-spin' : 'fa-envelope']"></i> 
          {{ isGeneratingCard ? '...' : 'Thiệp' }}
        </button>
        <button 
          @click="view3DCard"
          class="flex-1 min-w-[100px] py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold rounded-xl uppercase tracking-widest hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] transition-all duration-300 shadow-lg text-xs flex items-center justify-center gap-2"
        >
          <i class="fa-solid fa-cube"></i> 3D
        </button>
        <button 
          @click="copyWish"
          class="flex-1 min-w-[80px] py-3 border border-gold/30 rounded-xl uppercase tracking-widest hover:bg-gold/10 hover:border-gold transition-all duration-300 text-xs text-white/80 hover:text-gold flex items-center justify-center gap-2"
        >
          <i class="fa-solid fa-copy"></i>
        </button>
        <button 
          @click="shareWish"
          class="flex-1 min-w-[80px] py-3 border border-gold/30 rounded-xl uppercase tracking-widest hover:bg-gold/10 hover:border-gold transition-all duration-300 text-xs text-white/80 hover:text-gold flex items-center justify-center gap-2"
        >
          <i class="fa-solid fa-share"></i>
        </button>
        <button 
          @click="reload"
          class="w-full py-3 border border-white/20 rounded-xl uppercase tracking-widest hover:bg-white/5 transition-all duration-300 text-xs text-white/50 hover:text-white flex items-center justify-center gap-2"
        >
          <i class="fa-solid fa-rotate"></i> Làm Lại Từ Đầu
        </button>
      </div>
    </div>
  </div>

  <!-- 3D Card Modal -->
  <Teleport to="body">
    <div 
      v-if="show3DCard" 
      class="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
      @click.self="show3DCard = false"
    >
      <div class="relative max-w-lg w-full">
        <button 
          @click="show3DCard = false"
          class="absolute -top-12 right-0 text-white/70 hover:text-white text-xl"
        >
          <i class="fa-solid fa-xmark"></i> Đóng
        </button>
        
        <!-- 3D Card with CSS perspective -->
        <div class="card-3d-container">
          <div class="card-3d">
            <img 
              :src="cardDataUrl" 
              class="w-full rounded-xl shadow-2xl"
              alt="Thiệp Tết 3D"
            />
          </div>
        </div>
        
        <p class="text-center text-white/50 text-sm mt-6">
          Di chuột để xem hiệu ứng 3D ✨
        </p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.card-3d-container {
  perspective: 1000px;
}

.card-3d {
  transition: transform 0.3s ease;
  transform-style: preserve-3d;
}

.card-3d:hover {
  animation: card-rotate 3s ease-in-out infinite;
}

@keyframes card-rotate {
  0%, 100% { transform: rotateY(-15deg) rotateX(5deg); }
  50% { transform: rotateY(15deg) rotateX(-5deg); }
}
</style>
