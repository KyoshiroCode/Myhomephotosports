<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { vReveal } from '@/directives/reveal'

interface StatItem {
  target: number
  decimals: number
  suffix: string
  label: string
  current: number
}

const stats = ref<StatItem[]>([
  { target: 50, decimals: 0, suffix: '+', label: 'Proyek', current: 0 },
  { target: 98, decimals: 0, suffix: '%', label: 'Kepuasan', current: 0 },
  { target: 4.9, decimals: 1, suffix: '', label: 'Rating', current: 0 },
])

const statsRef = ref<HTMLElement | null>(null)
let animationId: number | undefined
let observer: IntersectionObserver | undefined
let hasAnimated = false

const formatValue = (stat: StatItem): string =>
  `${stat.current.toFixed(stat.decimals)}${stat.suffix}`

const runCountUp = (): void => {
  const duration = 2000
  const startTime = performance.now()

  const tick = (now: number): void => {
    const progress = Math.min((now - startTime) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic

    stats.value.forEach((stat) => {
      stat.current = stat.target * eased
    })

    if (progress < 1) {
      animationId = requestAnimationFrame(tick)
    } else {
      stats.value.forEach((stat) => {
        stat.current = stat.target
      })
    }
  }

  animationId = requestAnimationFrame(tick)
}

onMounted(() => {
  if (!statsRef.value) return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true
          runCountUp()
          observer?.disconnect()
        }
      })
    },
    { threshold: 0.4 }
  )

  observer.observe(statsRef.value)
})

onBeforeUnmount(() => {
  if (animationId) cancelAnimationFrame(animationId)
  observer?.disconnect()
})
</script>

<template>
  <section
    id="about-section"
    v-fade-section
    class="relative overflow-hidden bg-black py-20 text-white md:py-28"
  >
    <!-- Subtle grid accent -->
    <div
      class="pointer-events-none absolute inset-0 opacity-[0.05]"
      style="
        background-image: linear-gradient(#fff 1px, transparent 1px),
          linear-gradient(90deg, #fff 1px, transparent 1px);
        background-size: 64px 64px;
      "
    ></div>

    <div class="container relative mx-auto px-4 md:px-6">
      <div class="flex flex-col items-center gap-14 lg:flex-row lg:gap-20">
        <!-- Image -->
        <div v-reveal class="about-image group relative w-full lg:w-1/2">
          <!-- Offset frame -->
          <div
            class="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-white/20 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
          ></div>

          <div
            class="relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900"
          >
            <img
              src="https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LIGA%201-20261118T072206Z-1-001/LIGA%201/MyHome_UP%20(1%20of%201)-2.jpg?updatedAt=1794987001234"
              alt="Tentang MyHome Photosports"
              loading="lazy"
              class="about-photo h-[350px] w-full object-cover md:h-[500px]"
            />

            <div
              class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
            ></div>

            <!-- Index number -->
            <span
              class="pointer-events-none absolute right-5 top-3 font-['Oswald'] text-5xl font-extrabold text-white/30 transition-colors duration-500 group-hover:text-white/60"
            >
              01
            </span>

            <!-- Experience badge -->
            <div
              class="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1"
            >
              <span
                class="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-black"
              >
                <svg
                  class="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 22V12h6v10"
                  />
                </svg>
              </span>
              <div class="leading-tight">
                <p class="font-['Oswald'] text-xl font-bold text-white">
                  5+ Tahun
                </p>
                <p
                  class="font-['Oswald'] text-[11px] uppercase tracking-[0.2em] text-gray-400"
                >
                  Pengalaman
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Content -->
        <div
          v-reveal
          class="w-full lg:w-1/2"
          style="--reveal-delay: 150ms"
        >
          <span
            class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-400"
          >
            Who We Are
          </span>

          <h2
            class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic leading-tight tracking-tight md:text-6xl"
          >
            Tentang <span class="text-gray-500">MyHome Photosports</span>
          </h2>

          <div class="mt-5 mb-7 flex items-center gap-2">
            <span class="h-1 w-10 bg-white"></span>
            <span class="h-1 w-10 bg-gray-600"></span>
          </div>

          <p
            class="mb-4 font-['Oswald'] text-lg font-semibold leading-relaxed text-white md:text-xl"
          >
            Mengabadikan Momen, Menceritakan Perjalanan.
          </p>

          <p
            class="mb-4 font-['Oswald'] text-base leading-relaxed text-gray-400 md:text-lg"
          >
            MyHome Photosports merupakan penyedia jasa dokumentasi olahraga
            profesional yang berbasis di Jember, Jawa Timur.
          </p>

          <p
            class="mb-4 font-['Oswald'] text-base leading-relaxed text-gray-400 md:text-lg"
          >
            Kami berfokus pada dokumentasi visual di berbagai cabang olahraga,
            mulai dari kompetisi sepak bola, minisoccer, futsal, basket, hingga
            berbagai event olahraga lainnya.
          </p>

          <p
            class="mb-4 font-['Oswald'] text-base leading-relaxed text-gray-400 md:text-lg"
          >
            Dengan tim fotografer yang berpengalaman dan memiliki ketertarikan
            besar terhadap dunia olahraga, kami berkomitmen menghadirkan
            dokumentasi visual berkualitas tinggi untuk mengabadikan setiap
            momen, perjuangan, dan cerita di balik sebuah pertandingan.
          </p>

          <p
            class="mb-8 border-l-2 border-white pl-4 font-['Oswald'] text-base italic leading-relaxed text-white md:text-lg"
          >
            Bagi kami, setiap pertandingan memiliki cerita yang layak untuk
            diabadikan.
          </p>

          <!-- Statistics -->
          <div ref="statsRef" class="grid grid-cols-3 gap-3 md:gap-4">
            <div
              v-for="(stat, index) in stats"
              :key="stat.label"
              v-reveal
              class="stat-card group rounded-2xl border border-white/10 bg-neutral-900 p-4 text-center md:p-5"
              :style="{ '--reveal-delay': `${index * 100}ms` }"
            >
              <p
                class="font-['Oswald'] text-3xl font-bold tabular-nums text-white transition-colors duration-300 group-hover:text-black md:text-4xl"
              >
                {{ formatValue(stat) }}
              </p>
              <p
                class="mt-1 font-['Oswald'] text-[11px] uppercase tracking-[0.2em] text-gray-500 transition-colors duration-300 group-hover:text-gray-600 md:text-xs"
              >
                {{ stat.label }}
              </p>
            </div>
          </div>

          <!-- Button -->
          <a
            href="#contact-section"
            class="group/btn mt-9 inline-flex items-center gap-3 rounded-full border border-white bg-white px-8 py-3.5 font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-transparent hover:text-white"
          >
            Hubungi Kami
            <svg
              class="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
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
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Scroll reveal */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--reveal-delay, 0s);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Stat card: reveal + hover digabung */
.stat-card.reveal {
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.4s ease,
    border-color 0.4s ease,
    box-shadow 0.4s ease;
  transition-delay: var(--reveal-delay, 0s), var(--reveal-delay, 0s), 0s, 0s, 0s;
}

.stat-card.reveal.is-visible:hover {
  transform: translateY(-6px);
  background-color: #fff;
  border-color: #fff;
  box-shadow: 0 20px 40px rgb(0 0 0 / 40%);
  transition-delay: 0s;
}

/* Foto: warna asli, zoom pelan saat hover */
.about-photo {
  transform: scale(1.06);
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.about-image:hover .about-photo {
  transform: scale(1);
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .stat-card,
  .about-photo {
    transition: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }
}
</style>