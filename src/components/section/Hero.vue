
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface HeroSlide {
  image: string
  title: string
  subtitle: string
  description: string
}

const slides: HeroSlide[] = [
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LIGA%201-20261118T072206Z-1-001/LIGA%201/MyHome_Persija%20(36%20of%2072).jpg?updatedAt=1794987099255',
    title: 'MYHOME PHOTOSPORTS',
    subtitle: 'Sports Photography',
    description:
      'Mengabadikan setiap momen, menangkap setiap cerita.',
  },
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LIGA%201-20261118T072206Z-1-001/LIGA%201/MyHome_Persija%20(13%20of%2072).jpg?updatedAt=1794986909013',
    title: 'CAPTURE THE MOMENT',
    subtitle: 'Every Moment Matters',
    description:
      'Setiap pertandingan memiliki cerita yang layak untuk dikenang.',
  },
  {
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LIGA%201-20261118T072206Z-1-001/LIGA%201/MyHome_Persija%20(35%20of%2072).jpg?updatedAt=1794987083565',
    title: 'FROM HOME TO FIELD',
    subtitle: 'Professional Sports Photography',
    description:
      'Merekam semangat, perjuangan, dan emosi di setiap lapangan.',
  },
]

const currentSlide = ref(0)

const activeSlide = computed(
  () => slides[currentSlide.value] ?? slides[0]
)

let autoplayInterval: ReturnType<typeof setInterval> | undefined

const nextSlide = (): void => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

const prevSlide = (): void => {
  currentSlide.value =
    (currentSlide.value - 1 + slides.length) % slides.length
}

const goToSlide = (index: number): void => {
  currentSlide.value = index
}

onMounted(() => {
  autoplayInterval = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
  }
})
</script>

<template>
  <section
    id="hero-section"
    class="relative min-h-screen overflow-hidden bg-black pt-16"
  >
    <!-- Background Carousel -->
    <div
      v-for="(slide, index) in slides"
      :key="index"
      class="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
      :class="currentSlide === index ? 'opacity-100' : 'opacity-0'"
      :style="{ backgroundImage: `url('${slide.image}')` }"
    ></div>

    <!-- Dark Overlay -->
    <div class="absolute inset-0 bg-black/55"></div>

    <!-- Gradient Overlay -->
    <div
      class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"
    ></div>

    <!-- Hero Content -->
    <div
      class="container relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] items-center px-6 md:px-12 lg:px-20"
    >
      <div class="max-w-3xl text-left">
        <span
          class="mb-5 inline-block bg-white px-4 py-2 font-['Oswald'] text-sm uppercase tracking-[0.2em] text-black"
        >
          Selamat Datang di MyHome Photosports
        </span>

        <h1
          class="mb-6 font-['Oswald'] text-5xl font-extrabold leading-[1.1] text-white md:text-7xl lg:text-8xl"
        >
          MYHOME PHOTOSPORTS
        </h1>

        <p
          class="mb-8 max-w-xl font-['Oswald'] text-lg leading-relaxed text-white/80 md:text-xl"
        >
          Jasa Dokumentasi Olahraga Profesional
          <br class="hidden md:block" />
          Mengabadikan setiap momen, menangkap setiap cerita.
          <span class="mt-2 block text-white">
            #fromhometofieldforphoto
          </span>
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col gap-4 sm:flex-row">
          <a
            href="/services"
            class="rounded-full bg-white px-8 py-4 text-center font-['Oswald'] font-bold uppercase tracking-wider text-black transition hover:bg-gray-200"
          >
            Lihat Layanan
          </a>

          <a
            href="#contact-section"
            class="rounded-full border-2 border-white px-8 py-4 text-center font-['Oswald'] font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </div>

    <!-- Carousel Controls -->
    <div
      class="absolute bottom-8 right-6 z-20 flex items-center gap-4 md:right-12 lg:right-20"
    >
      <!-- Previous -->
      <button
        @click="prevSlide"
        aria-label="Previous slide"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition hover:bg-white hover:text-black"
      >
        &#8592;
      </button>

      <!-- Indicators -->
      <div class="flex items-center gap-2">
        <button
          v-for="(_, index) in slides"
          :key="index"
          @click="goToSlide(index)"
          :aria-label="`Go to slide ${index + 1}`"
          class="h-2 rounded-full transition-all duration-300"
          :class="
            currentSlide === index
              ? 'w-8 bg-white'
              : 'w-2 bg-white/50 hover:bg-white'
          "
        ></button>
      </div>

      <!-- Next -->
      <button
        @click="nextSlide"
        aria-label="Next slide"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition hover:bg-white hover:text-black"
      >
        &#8594;
      </button>
    </div>

    <!-- Slide Number -->
    <div
      class="absolute bottom-10 left-6 z-10 font-['Oswald'] text-sm tracking-widest text-white/60 md:left-12 lg:left-20"
    >
      <span class="text-white">
        {{ String(currentSlide + 1).padStart(2, '0') }}
      </span>
      /
      {{ String(slides.length).padStart(2, '0') }}
    </div>
  </section>
</template>
