import { reactive, computed } from 'vue'

// Layout Config
export const LayoutConfig = {
    "1x1": { rows: 1, cols: 1, width: 600, height: 800, gap: 20, padding: 30 },
    "1x4": { rows: 4, cols: 1, width: 300, height: 1400, gap: 15, padding: 25 },
    "2x2": { rows: 2, cols: 2, width: 800, height: 900, gap: 15, padding: 30 },
}

// Frame Config
export const FrameConfig = {
    "1x1": ["khung1", "khung2", "khung3", "khung4"],
    "1x4": ["khung-tet", "khung-viet-nam", "khung-xuan-binh-ngo", "khung-bun-bo-tet"],
    "2x2": ["khung1", "khung2", "khung3", "khung4"],
}

// App State
export const appState = reactive({
    currentStep: 0,
    layout: "1x1",
    frameName: "khung1",
    frameImage: "/images/1x1/khung1.png",
    photos: [],
    maxPhotos: 1,
    finalImageBase64: null,
    inputs: { v1: '', v2: '', v3: '' },
    isCapturing: false,
    // AI Results
    aiWish: '',
    luckyNumber: '88',
    numberExplanation: '',
    luckyColor: { name: '', hex: '', explanation: '' },
    isGenerating: false,
})

// Actions
export function setLayout(type) {
    appState.layout = type
    appState.maxPhotos = LayoutConfig[type].rows * LayoutConfig[type].cols
    appState.photos = []
    const defaultFrame = FrameConfig[type][0]
    setFrame(defaultFrame)
}

export function setFrame(frameName) {
    appState.frameName = frameName
    appState.frameImage = `/images/${appState.layout}/${frameName}.png`
}

export function addPhoto(dataUrl) {
    if (appState.photos.length < appState.maxPhotos) {
        appState.photos.push(dataUrl)
    }
}

export function resetPhotos() {
    appState.photos = []
}

export function goToStep(step) {
    appState.currentStep = step
}

export function setFinalImage(base64) {
    appState.finalImageBase64 = base64
}

export function setInputs(inputs) {
    appState.inputs = inputs
}

// Computed
export const isReadyToProcess = computed(() =>
    appState.photos.length === appState.maxPhotos
)
