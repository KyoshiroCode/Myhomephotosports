<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const LOGO =
  'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/White%20Vertikal.png?updatedAt=1795775440905'

const props = withDefaults(
  defineProps<{
    /** Gambar penting yang ikut ditunggu sebelum loading screen hilang (mis. foto hero pertama) */
    images?: string[]
    /** Lama minimal loading screen tampil (ms) supaya tidak berkedip */
    minDuration?: number
    /** Batas maksimal menunggu (ms). Setelah ini loading screen tetap ditutup */
    maxDuration?: number
  }>(),
  {
    images: () => [],
    minDuration: 1800,
    maxDuration: 8000,
  }
)

const emit = defineEmits<{ done: [] }>()

const visible = ref(true)
const progress = ref(0) // 0 - 100

let ready = false
let startTime = 0
let rafId: number | undefined
let maxTimer: ReturnType<typeof setTimeout> | undefined

const setScrollLock = (locked: boolean): void => {
  const value = locked ? 'hidden' : ''
  document.documentElement.style.overflow = value
  document.body.style.overflow = value
}

const preload = (src: string): Promise<void> =>
  new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => resolve() // gambar gagal jangan menahan loading screen
    img.src = src
  })

const pageLoaded = (): Promise<void> =>
  document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise((resolve) =>
        window.addEventListener('load', () => resolve(), { once: true })
      )

const finish = (): void => {
  if (!visible.value) return
  visible.value = false
  setScrollLock(false)
  emit('done')
}

const tick = (now: number): void => {
  const elapsed = now - startTime

  // Sebelum siap: bar merayap sampai 90%. Setelah siap: lanjut ke 100%.
  const target = ready
    ? 100
    : Math.min(90, (elapsed / props.minDuration) * 90)

  progress.value += (target - progress.value) * 0.1
  if (ready && progress.value > 99.3) progress.value = 100

  if (ready && progress.value >= 100 && elapsed >= props.minDuration) {
    finish()
    return
  }

  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  setScrollLock(true)
  startTime = performance.now()

  Promise.all([
    pageLoaded(),
    ...[LOGO, ...props.images].map(preload),
  ]).then(() => {
    ready = true
  })

  // Pengaman: kalau ada yang menggantung, tetap tutup setelah batas maksimal
  maxTimer = setTimeout(() => {
    ready = true
  }, props.maxDuration)

  rafId = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (maxTimer) clearTimeout(maxTimer)
  setScrollLock(false)
})
</script>

<template>
  <Transition name="loader">
    <div
      v-if="visible"
      class="loader fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-black text-white"
      role="status"
      aria-live="polite"
      aria-label="Memuat website"
    >
      <!-- Grid accent -->
      <div
        class="pointer-events-none absolute inset-0 opacity-[0.05]"
        style="
          background-image: linear-gradient(#fff 1px, transparent 1px),
            linear-gradient(90deg, #fff 1px, transparent 1px);
          background-size: 64px 64px;
        "
      ></div>

      <!-- Glow -->
      <div
        class="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[120px]"
      ></div>

      <div class="loader-content relative flex flex-col items-center px-6">
        <img
          :src="LOGO"
          alt="MyHome Photosports"
          class="loader-logo h-36 w-auto object-contain md:h-48"
          draggable="false"
        />

        <!-- Progress -->
        <div class="mt-10 w-56 md:w-72">
          <div class="h-px w-full overflow-hidden bg-white/15">
            <div
              class="h-full origin-left bg-white"
              :style="{ transform: `scaleX(${progress / 100})` }"
            ></div>
          </div>

          <div
            class="mt-3 flex items-center justify-between font-['Oswald'] text-[11px] uppercase tracking-[0.3em] text-gray-400"
          >
            <span>Loading</span>
            <span class="tabular-nums text-white">
              {{ Math.round(progress) }}%
            </span>
          </div>
        </div>
      </div>

      <p
        class="loader-content absolute bottom-8 px-6 text-center font-['Oswald'] text-[11px] uppercase tracking-[0.3em] text-gray-500"
      >
        Capture The Moment. Tell The Story.
      </p>
    </div>
  </Transition>
</template>

<style scoped>
/* Logo: muncul pelan, lalu berdenyut halus */
.loader-logo {
  animation:
    loader-logo-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both,
    loader-pulse 2.4s ease-in-out 0.9s infinite;
}

@keyframes loader-logo-in {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes loader-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.55;
  }
}

/* Masuk: layar loading muncul dengan fade + geser dari bawah */
.loader-enter-active {
  transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.loader-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.loader-enter-to {
  opacity: 1;
  transform: translateY(0);
}

/* Keluar: isi memudar, lalu layar terangkat ke atas */
.loader-leave-active {
  transition: transform 0.9s cubic-bezier(0.76, 0, 0.24, 1);
}

.loader-leave-active .loader-content {
  transition: opacity 0.35s ease;
}

.loader-leave-to {
  transform: translateY(-100%);
}

.loader-leave-to .loader-content {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .loader-logo {
    animation: none;
  }

  .loader-leave-active {
    transition: opacity 0.4s ease;
  }

  .loader-leave-to {
    transform: none;
    opacity: 0;
  }
}
</style>