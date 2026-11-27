<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { vReveal } from '@/directives/reveal'

// TODO: ganti dengan link foto About yang baru.
const aboutImage =
  'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LIGA%201-20261118T072206Z-1-001/LIGA%201/MyHome_UP%20(1%20of%201)-2.jpg?updatedAt=1794987001234'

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
  { target: 5, decimals: 0, suffix: '+', label: 'Tahun Pengalaman', current: 0 },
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
    class="relative overflow-hidden bg-black py-20 text-white md:py-32"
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

    <!-- Watermark outline -->
    <div
      class="about-watermark pointer-events-none absolute -bottom-6 -right-4 select-none font-['Oswald'] font-extrabold uppercase italic leading-none"
      aria-hidden="true"
    >
      MyHome
    </div>

    <!-- Glow -->
    <div
      class="pointer-events-none absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-white/5 blur-[120px]"
    ></div>

    <div class="container relative mx-auto px-4 md:px-6">
      <div class="flex flex-col items-center gap-16 lg:flex-row lg:gap-24">
        <!-- Image (bersih, tanpa overlay apa pun) -->
        <div
          v-reveal
          class="about-from-left about-image group relative w-full lg:w-[46%]"
        >
          <!-- Dekorasi di luar gambar: pola titik -->
          <div
            class="about-dots pointer-events-none absolute -left-6 -top-6 h-32 w-32 md:-left-8 md:-top-8 md:h-40 md:w-40"
          ></div>

          <!-- Dekorasi di luar gambar: frame offset -->
          <div
            class="absolute -bottom-5 -right-5 h-full w-full rounded-3xl border border-white/25 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2"
          ></div>

          <div
            class="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900"
          >
            <img
              :src="aboutImage"
              alt="Tentang MyHome Photosports"
              loading="lazy"
              class="about-photo h-[400px] w-full object-cover md:h-[580px]"
            />
          </div>
        </div>

        <!-- Content -->
        <div
          v-reveal
          class="about-from-right w-full lg:w-[54%]"
          style="--reveal-delay: 150ms"
        >
          <div class="flex items-center gap-4">
            <span class="h-px w-10 bg-white/40"></span>
            <span
              class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-400"
            >
              Who We Are
            </span>
          </div>

          <h2
            class="mt-4 font-['Oswald'] text-5xl font-extrabold uppercase italic leading-[1.05] tracking-tight md:text-6xl"
          >
            Tentang
            <span class="block text-gray-500">MyHome Photosports</span>
          </h2>

          <div class="mt-6 mb-8 flex items-center gap-2">
            <span class="h-1 w-12 bg-white"></span>
            <span class="h-1 w-6 bg-gray-600"></span>
          </div>

          <p
            class="mb-6 font-['Oswald'] text-2xl font-semibold leading-snug text-white md:text-3xl"
          >
            Mengabadikan Momen, Menceritakan Perjalanan.
          </p>

          <div
            class="space-y-4 font-['Oswald'] text-base leading-relaxed text-gray-400 md:text-lg"
          >
            <p>
              MyHome Photosports merupakan penyedia jasa dokumentasi olahraga
              profesional yang berbasis di Jember, Jawa Timur.
            </p>

            <p>
              Kami berfokus pada dokumentasi visual di berbagai cabang olahraga,
              mulai dari kompetisi sepak bola, minisoccer, futsal, basket,
              hingga berbagai event olahraga lainnya.
            </p>

            <p>
              Dengan tim fotografer yang berpengalaman dan memiliki
              ketertarikan besar terhadap dunia olahraga, kami berkomitmen
              menghadirkan dokumentasi visual berkualitas tinggi untuk
              mengabadikan setiap momen, perjuangan, dan cerita di balik
              sebuah pertandingan.
            </p>
          </div>

          <!-- Quote -->
          <blockquote
            class="relative mt-8 rounded-2xl border border-white/10 bg-white/5 py-5 pl-16 pr-6"
          >
            <span
              class="absolute left-5 top-1 font-['Oswald'] text-6xl font-extrabold leading-none text-white/25"
              aria-hidden="true"
            >
              “
            </span>
            <p
              class="font-['Oswald'] text-base italic leading-relaxed text-white md:text-lg"
            >
              Bagi kami, setiap pertandingan memiliki cerita yang layak untuk
              diabadikan.
            </p>
          </blockquote>

          <!-- Statistics -->
          <div ref="statsRef" class="mt-8 grid grid-cols-3 gap-3 md:gap-4">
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
                class="mt-1 font-['Oswald'] text-[10px] uppercase leading-tight tracking-[0.2em] text-gray-500 transition-colors duration-300 group-hover:text-gray-600 md:text-xs"
              >
                {{ stat.label }}
              </p>
            </div>
          </div>

          <!-- Button -->
          <a
            href="#contact-section"
            class="group/btn mt-10 inline-flex items-center gap-3 rounded-full border border-white bg-white px-8 py-3.5 font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-transparent hover:text-white"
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

/* Gambar & teks masuk dari samping di layar besar */
@media (min-width: 1024px) {
  .about-from-left.reveal {
    transform: translateX(-56px);
  }

  .about-from-right.reveal {
    transform: translateX(56px);
  }

  .about-from-left.reveal.is-visible,
  .about-from-right.reveal.is-visible {
    transform: translateX(0);
  }
}

/* Watermark outline */
.about-watermark {
  font-size: clamp(120px, 22vw, 340px);
  color: transparent;
  -webkit-text-stroke: 1px rgb(255 255 255 / 7%);
}

/* Pola titik dekoratif */
.about-dots {
  background-image: radial-gradient(
    rgb(255 255 255 / 35%) 1.5px,
    transparent 1.5px
  );
  background-size: 16px 16px;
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
  transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1);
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