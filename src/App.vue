<script setup>
import { appState } from './stores/appStore'
import Header from './components/Header.vue'
import Timeline from './components/Timeline.vue'
import Particles from './components/Particles.vue'
import MusicPlayer from './components/MusicPlayer.vue'
import PhotoBooth from './components/steps/PhotoBooth.vue'
import OracleForm from './components/steps/OracleForm.vue'
import CardPicker from './components/steps/CardPicker.vue'
import ResultView from './components/steps/ResultView.vue'
</script>

<template>
  <div class="font-museomoderno">

    <!-- Floating Particles -->
    <Particles />
    
    <!-- Music Player -->
    <MusicPlayer />
    
    <!-- Header -->
    <div class="container mx-auto max-w-7xl px-4 relative z-10">
      <Header />
    </div>

    <!-- Main Content -->
    <main class="w-full min-h-screen pt-8 pb-10 px-4 flex flex-col items-center">
      <!-- Timeline Progress -->
      <Timeline :current-step="appState.currentStep" />

      <!-- Steps -->
      <Transition name="fade" mode="out-in">
        <PhotoBooth v-if="appState.currentStep === 0" key="step0" />
        <OracleForm v-else-if="appState.currentStep === 1" key="step1" />
        <CardPicker v-else-if="appState.currentStep === 2" key="step2" />
        <ResultView v-else-if="appState.currentStep === 3" key="step3" />
      </Transition>
    </main>

    <!-- Hidden Canvas for Processing -->
    <canvas id="process-canvas" class="hidden"></canvas>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
.luta-tet-left{
position:fixed;
top:100px;
left:0;
z-index:0;
width:180px;/*kích thước câu đối bên trái, bạn có thể tăng hoặc giảm*/
}
.luta-tet-right{
position:fixed;
top:100px;
right:0;
z-index:0;
width:180px;/*kích thước câu đối bên phải, bạn có thể tăng hoặc giảm*/
}
/* ẩn banner khi kích thước màn hình nhỏ hơn 15 inch để tránh cho mất nội dung*/
@media(max-width:1524px){
.luta-tet-left,.luta-tet-right{
display:none!important
}
}

</style>
