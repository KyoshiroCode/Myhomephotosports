<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface HeroSlide {
  image: string
  label: string
  title: string
  description: string
  tag?: string
}

// Slide pertama = MAIN DISPLAY. Urutan & teks bisa disesuaikan dengan isi foto.
const slides: HeroSlide[] = [
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MAIN%20DISPLAY%20HERO%20SECTION%20(1%20of%201).jpg',
    label: 'Selamat Datang di MyHome Photosports',
    title: 'MyHome Photosports',
    description:
      'Jasa dokumentasi olahraga profesional. Mengabadikan setiap momen, menangkap setiap cerita.',
    tag: '#fromhometofieldforphoto',
  },
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MyHome_Persija%20(36%20of%2072).jpg',
    label: 'Every Moment Matters',
    title: 'Capture The Moment',
    description:
      'Setiap pertandingan memiliki cerita yang layak untuk dikenang.',
  },
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MyHome_Persija%20(13%20of%2072).jpg',
    label: 'Passion On The Pitch',
    title: 'Semangat Tanpa Batas',
    description:
      'Dari sorak suporter hingga peluit akhir, kami hadir di setiap detik pertandingan.',
  },
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MyHome_Persija%20(20%20of%2072).jpg',
    label: 'Professional Sports Photography',
    title: 'From Home To Field',
    description:
      'Merekam semangat, perjuangan, dan emosi di setiap lapangan.',
    tag: '#fromhometofieldforphoto',
  },
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MyHome_Persija%20(35%20of%2072).jpg',
    label: 'Cerita Di Balik Skor',
    title: 'Beyond The Score',
    description:
      'Bukan hanya hasil akhir, tetapi perjuangan dan emosi yang menyertainya.',
  },
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MyHome_Persija%20(50%20of%2072).jpg',
    label: 'Action Photography',
    title: 'Speed. Power. Emotion.',
    description:
      'Gerakan cepat dan momen krusial diabadikan dalam detail yang tajam.',
  },
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MyHome_Nikon%20(3%20of%201).jpg',
    label: 'The Team Behind The Shot',
    title: 'Behind The Lens',
    description:
      'Tim fotografer berpengalaman dengan peralatan profesional, setiap frame dibuat sepenuh hati.',
  },
]

// Durasi tiap slide (ms). Ini juga menjadi "jam" autoplay lewat animasi progress.
const AUTOPLAY_MS = 6000

const currentSlide = ref(0)
const isPaused = ref(false)

const activeSlide = computed(() => slides[currentSlide.value] ?? slides[0]!)

const goToSlide = (index: number): void => {
  currentSlide.value = (index + slides.length) % slides.length
}

const nextSlide = (): void => goToSlide(currentSlide.value + 1)
const prevSlide = (): void => goToSlide(currentSlide.value - 1)

/* ---------- Swipe (HP) ---------- */
let touchStartX = 0

const onTouchStart = (e: TouchEvent): void => {
  touchStartX = e.changedTouches[0]?.clientX ?? 0
}

const onTouchEnd = (e: TouchEvent): void => {
  const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX
  if (Math.abs(deltaX) < 50) return
  if (deltaX < 0) nextSlide()
  else prevSlide()
}

/* ---------- Scroll ke section ---------- */
const scrollToSection = (selector: string): void => {
  const target = document.querySelector(selector)
  if (!target) return

  const top = target.getBoundingClientRect().top + window.scrollY - 72
  window.scrollTo({ top, behavior: 'smooth' })
}

// Preload semua gambar supaya pergantian slide tidak berkedip
onMounted(() => {
  slides.forEach((slide) => {
    const img = new Image()
    img.src = slide.image
  })
})
</script>

<template>
  <section
    id="hero-section"
    class="relative min-h-[100svh] overflow-hidden bg-black pt-20"
    :style="{ '--autoplay-ms': `${AUTOPLAY_MS}ms` }"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <!-- Background carousel -->
    <img
      v-for="(slide, index) in slides"
      :key="slide.image"
      :src="slide.image"
      alt=""
      aria-hidden="true"
      decoding="async"
      class="hero-slide absolute inset-0 h-full w-full object-cover"
      :class="{ 'is-active': currentSlide === index }"
    />

    <!-- Overlays -->
    <div class="absolute inset-0 bg-black/50"></div>
    <div
      class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"
    ></div>
    <div
      class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent"
    ></div>

    <!-- Subtle grid accent -->
    <!-- <div
      class="pointer-events-none absolute inset-0 opacity-[0.05]"
      style="
        background-image: linear-gradient(#fff 1px, transparent 1px),
          linear-gradient(90deg, #fff 1px, transparent 1px);
        background-size: 64px 64px;
      "
    ></div> -->

    <!-- Hero content -->
    <div
      class="container relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] items-center px-6 pb-24 md:px-12 lg:px-20"
    >
      <div class="max-w-3xl text-left">
        <!-- Teks berganti per slide -->
        <Transition
          name="hero-text"
          mode="out-in"
          :duration="{ enter: 1000, leave: 350 }"
        >
          <div :key="currentSlide" aria-live="polite">
            <span
              class="hero-item mb-5 inline-block bg-white px-6 py-2.5 font-['Oswald'] text-xs font-semibold uppercase tracking-[0.25em] text-black md:text-sm"
              style="--i: 0"
            >
              {{ activeSlide.label }}
            </span>

            <h1
              class="hero-item mb-6 font-['Oswald'] text-5xl font-extrabold uppercase italic leading-[1.05] tracking-tight text-white md:text-7xl lg:text-8xl"
              style="--i: 1"
            >
              {{ activeSlide.title }}
            </h1>

            <p
              class="hero-item mb-8 max-w-xl font-['Oswald'] text-lg leading-relaxed text-white/80 md:text-xl"
              style="--i: 2"
            >
              {{ activeSlide.description }}
              <span
                v-if="activeSlide.tag"
                class="mt-2 block font-semibold text-white"
              >
                {{ activeSlide.tag }}
              </span>
            </p>
          </div>
        </Transition>

        <!-- CTA -->
        <div class="flex flex-col gap-4 sm:flex-row">
          <a
            href="#services-section"
            class="group inline-flex items-center justify-center gap-3 rounded-full border border-white bg-white px-8 py-3.5 font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-transparent hover:text-white"
            @click.prevent="scrollToSection('#services-section')"
          >
            Lihat Layanan
            <svg
              class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7-7 7 7-7 7"
              />
            </svg>
          </a>

          <a
            href="#contact-section"
            class="inline-flex items-center justify-center rounded-full border border-white/70 px-8 py-3.5 font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-black"
            @click.prevent="scrollToSection('#contact-section')"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </div>

    <!-- Slide number -->
    <div
      class="absolute bottom-10 left-6 z-10 font-['Oswald'] text-sm tracking-[0.25em] text-white/60 md:left-12 lg:left-20"
    >
      <span class="text-white">
        {{ String(currentSlide + 1).padStart(2, '0') }}
      </span>
      /
      {{ String(slides.length).padStart(2, '0') }}
    </div>

    <!-- Carousel controls -->
    <div
      class="absolute bottom-8 right-6 z-20 flex items-center gap-4 md:right-12 lg:right-20"
    >
      <button
        type="button"
        aria-label="Slide sebelumnya"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition-colors duration-300 hover:bg-white hover:text-black"
        @click="prevSlide"
      >
        <svg
          class="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 12H5m7 7-7-7 7-7"
          />
        </svg>
      </button>

      <!-- Indikator: garis progress, jalan sendiri sebagai timer autoplay -->
      <div class="flex items-center gap-2">
        <button
          v-for="(slide, index) in slides"
          :key="slide.image"
          type="button"
          :aria-label="`Ke slide ${index + 1}`"
          :aria-current="currentSlide === index"
          class="relative h-1 overflow-hidden rounded-full bg-white/30 transition-all duration-500 hover:bg-white/60"
          :class="currentSlide === index ? 'w-10 md:w-14' : 'w-4 md:w-6'"
          @click="goToSlide(index)"
        >
          <span
            v-if="currentSlide === index"
            :key="currentSlide"
            class="hero-progress absolute inset-y-0 left-0 block w-full origin-left bg-white"
            :class="{ 'is-paused': isPaused }"
            @animationend="nextSlide"
          ></span>
        </button>
      </div>

      <button
        type="button"
        aria-label="Slide berikutnya"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition-colors duration-300 hover:bg-white hover:text-black"
        @click="nextSlide"
      >
        <svg
          class="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 12h14m-7-7 7 7-7 7"
          />
        </svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
/* Slide background: crossfade + zoom pelan (Ken Burns) */
.hero-slide {
  opacity: 0;
  transform: scale(1);
  /* Reset zoom baru setelah fade-out selesai */
  transition:
    opacity 1s ease,
    transform 0s linear 1s;
}

.hero-slide.is-active {
  opacity: 1;
  transform: scale(1.08);
  transition:
    opacity 1s ease,
    transform 9s ease-out;
}

/* Progress indikator = timer autoplay */
.hero-progress {
  animation: hero-progress var(--autoplay-ms, 6000ms) linear forwards;
}

.hero-progress.is-paused {
  animation-play-state: paused;
}

@keyframes hero-progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

/* Transisi teks per slide */
.hero-item {
  will-change: opacity, transform;
}

.hero-text-enter-active .hero-item {
  transition:
    opacity 0.7s ease,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(var(--i, 0) * 100ms);
}

.hero-text-enter-from .hero-item {
  opacity: 0;
  transform: translateY(26px);
}

.hero-text-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.35s ease;
}

.hero-text-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

/* Accessibility: tanpa animasi & tanpa autoplay */
@media (prefers-reduced-motion: reduce) {
  .hero-slide,
  .hero-slide.is-active {
    transition: opacity 0.2s ease !important;
    transform: none !important;
  }

  .hero-progress {
    animation: none;
  }

  .hero-text-enter-active .hero-item,
  .hero-text-leave-active {
    transition: none !important;
  }

  .hero-text-enter-from .hero-item,
  .hero-text-leave-to {
    opacity: 1;
    transform: none;
  }
}
</style>