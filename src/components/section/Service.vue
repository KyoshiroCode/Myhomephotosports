<script setup lang="ts">
import { ref } from 'vue'
import { vReveal } from '@/directives/reveal'

interface ServiceItem {
  id: number
  title: string
  description: string
  image: string
  size: string
  featured?: boolean
}

// Foto di bawah sebagian masih placeholder (Unsplash). Ganti dengan foto MyHome sendiri.
const services: ServiceItem[] = [
  {
    id: 1,
    title: 'Dokumentasi Sepak Bola',
    description:
      'Dokumentasi pertandingan, kompetisi, hingga turnamen sepak bola.',
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MyHome_Persija%20(20%20of%2072).jpg',
    size: 'md:col-span-2 lg:col-span-2 lg:row-span-2',
    featured: true,
  },
  {
    id: 2,
    title: 'Dokumentasi Minisoccer',
    description:
      'Mengabadikan setiap aksi dan momen terbaik di lapangan minisoccer.',
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/service-assets/SCRL_0145.jpg',
    size: '',
  },
  {
    id: 3,
    title: 'Dokumentasi Futsal',
    description:
      'Dokumentasi pertandingan dan kompetisi futsal dengan hasil visual berkualitas.',
    image:
      'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/service-assets/SCRL_0165.jpg',
    size: '',
  },
  {
    id: 4,
    title: 'Dokumentasi Basket',
    description:
      'Mengabadikan setiap aksi, atmosfer, dan momen kompetitif di lapangan basket.',
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
    size: '',
  },
  {
    id: 5,
    title: 'Dokumentasi Padel & Tenis',
    description:
      'Dokumentasi pertandingan dan aktivitas olahraga di lapangan padel maupun tenis.',
    image:
      'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1200&q=80',
    size: '',
  },
  {
    id: 6,
    title: 'Dokumentasi Event Olahraga',
    description:
      'Layanan dokumentasi untuk berbagai kegiatan, kompetisi, dan penyelenggaraan event olahraga.',
    image:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80',
    size: 'md:col-span-2 lg:col-span-4',
    featured: true,
  },
]

// Teks berjalan di antara header dan kartu
const stripWords = [
  'Sepak Bola',
  'Minisoccer',
  'Futsal',
  'Basket',
  'Padel & Tenis',
  'Event Olahraga',
]

interface BusinessUnit {
  id: number
  name: string
  description: string
  offerings: string[]
  instagram: string
  link: string
  logo: string
  // Warna panggung logo: 'dark' untuk logo putih, 'light' untuk logo berwarna/gelap
  stage: 'dark' | 'light'
}

const businessUnits: BusinessUnit[] = [
  {
    id: 1,
    name: 'MyHome Picture',
    description: 'Jasa fotografi dan dokumentasi untuk berbagai momen spesial.',
    offerings: ['Wedding', 'Engagement', 'Graduation'],
    instagram: '@myhome.picture',
    link: 'https://www.instagram.com/myhome.picture/',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/White.png',
    stage: 'dark', // logo tulisan putih
  },
  {
    id: 2,
    name: 'BarBar PlayStation',
    description: 'Layanan penyewaan konsol game untuk kebutuhan hiburan Anda.',
    offerings: ['PlayStation 4', 'PlayStation 5', 'Nintendo Switch OLED'],
    instagram: '@ps4jember',
    link: 'https://www.instagram.com/ps4jember/',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Logo%20Background%20Transparant.png',
    stage: 'light', // logo tulisan biru
  },
  {
    id: 3,
    name: 'Rodi Jaya Persewaan Alat Pesta',
    description: 'Layanan persewaan perlengkapan pesta dan kebutuhan event.',
    offerings: ['Tenda', 'Dekorasi', 'Sound System', 'Lighting'],
    instagram: '@rodijayapap',
    link: 'https://www.instagram.com/rodijayapap/',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Rodi%20Jaya%20Full.png',
    stage: 'light', // ubah ke 'dark' kalau logonya tidak terlihat
  },
]

const failedLogos = ref<number[]>([])

const handleLogoError = (id: number): void => {
  if (!failedLogos.value.includes(id)) {
    failedLogos.value.push(id)
  }
}

const initials = (name: string): string =>
  name
    .split(' ')
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
</script>

<template>
  <section
    id="services-section"
    v-fade-section
    class="relative overflow-hidden bg-black py-20 text-white md:py-32"
  >
    <!-- Subtle grid accent -->
    <div
      class="pointer-events-none absolute inset-0 opacity-[0.03]"
      style="
        background-image: linear-gradient(#fff 1px, transparent 1px),
          linear-gradient(90deg, #fff 1px, transparent 1px);
        background-size: 64px 64px;
      "
    ></div>

    <!-- Glow accents -->
    <div
      class="pointer-events-none absolute left-[-10%] top-[-10%] h-[400px] w-[400px] rounded-full bg-white/5 blur-[120px]"
    ></div>
    <div
      class="pointer-events-none absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-white/5 blur-[120px]"
    ></div>

    <!-- Header -->
    <div class="container relative mx-auto px-4 md:px-6">
      <div v-reveal class="mb-14 text-center">
        <span
          class="font-['Oswald'] text-xs uppercase tracking-[0.5em] text-gray-500"
        >
          Our Featured Services
        </span>

        <h2
          class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase tracking-tight text-white md:text-6xl"
        >
          Layanan Kami
        </h2>

        <div class="mx-auto mt-6 flex items-center justify-center gap-3">
          <span class="h-1 w-12 bg-white"></span>
          <span class="h-1 w-6 bg-gray-600"></span>
        </div>

        <p class="mx-auto mt-6 max-w-2xl font-['Oswald'] text-gray-400">
          Kami menyediakan layanan dokumentasi profesional untuk berbagai
          kebutuhan olahraga.
        </p>
      </div>
    </div>

    <!-- Teks berjalan (outline) -->
    <div class="strip relative mb-14 md:mb-16" aria-hidden="true">
      <div class="strip-track">
        <div v-for="copy in 2" :key="copy" class="strip-group">
          <template v-for="word in stripWords" :key="`${copy}-${word}`">
            <span class="strip-word">{{ word }}</span>
            <span class="strip-dot">✦</span>
          </template>
        </div>
      </div>
    </div>

    <div class="container relative mx-auto px-4 md:px-6">
      <!-- Main services: bento grid -->
      <div
        class="grid auto-rows-[280px] grid-cols-1 gap-5 md:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-4"
      >
        <article
          v-for="(service, index) in services"
          :key="service.id"
          v-reveal
          class="service-card group relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900"
          :class="service.size"
          :style="{ '--reveal-delay': `${(index % 3) * 100}ms` }"
        >
          <img
            :src="service.image"
            alt=""
            loading="lazy"
            decoding="async"
            class="service-photo absolute inset-0 h-full w-full object-cover"
          />

          <!-- Overlay -->
          <div
            class="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10 transition-opacity duration-500 group-hover:opacity-90"
          ></div>
          <div
            class="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"
          ></div>

          <!-- Nomor -->
          <span
            class="pointer-events-none absolute left-6 top-4 font-['Oswald'] text-5xl font-extrabold text-white/25 transition-colors duration-500 group-hover:text-white/60 md:text-6xl"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <!-- Konten -->
          <div class="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <span
              class="mb-4 block h-0.5 w-10 bg-white transition-all duration-500 group-hover:w-24"
            ></span>

            <h3
              class="font-['Oswald'] font-extrabold uppercase italic leading-tight tracking-wide text-white"
              :class="
                service.featured
                  ? 'text-3xl md:text-4xl'
                  : 'text-xl md:text-2xl'
              "
            >
              {{ service.title }}
            </h3>

            <p
              class="mt-3 font-['Oswald'] leading-relaxed text-gray-300"
              :class="
                service.featured
                  ? 'max-w-xl text-base md:text-lg'
                  : 'line-clamp-3 text-sm'
              "
            >
              {{ service.description }}
            </p>
          </div>
        </article>
      </div>

      <!-- Other services -->
      <div
        v-reveal
        class="mt-20 rounded-[2.5rem] border border-white/10 bg-white/5 p-6 md:p-12"
      >
        <div class="mb-12">
          <span
            class="font-['Oswald'] text-xs uppercase tracking-[0.5em] text-gray-500"
          >
            Other Services
          </span>
          <h3
            class="mt-4 font-['Oswald'] text-4xl font-extrabold uppercase italic tracking-tight text-white md:text-5xl"
          >
            Beyond Sports Photography
          </h3>
          <div class="mt-6 flex items-center gap-3">
            <span class="h-1 w-12 bg-white"></span>
            <span class="h-1 w-6 bg-gray-600"></span>
          </div>
          <p class="mt-6 max-w-2xl font-['Oswald'] text-gray-400">
            Selain dokumentasi olahraga, kami juga menghadirkan layanan lain
            melalui unit usaha yang berada dalam jaringan MyHome.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div
            v-for="(unit, index) in businessUnits"
            :key="unit.id"
            v-reveal
            class="service-card group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-neutral-900"
            :style="{ '--reveal-delay': `${index * 100}ms` }"
          >
            <!-- Panggung logo (besar) -->
            <div
              class="relative flex h-48 items-center justify-center overflow-hidden px-8 md:h-56"
              :class="
                unit.stage === 'light'
                  ? 'bg-white'
                  : 'bg-gradient-to-br from-neutral-800 to-black'
              "
            >
              <!-- Pola tipis di panggung -->
              <div
                class="pointer-events-none absolute inset-0 opacity-[0.07]"
                :style="{
                  backgroundImage:
                    unit.stage === 'light'
                      ? 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)'
                      : 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }"
              ></div>

              <span
                class="absolute left-5 top-3 font-['Oswald'] text-4xl font-extrabold"
                :class="unit.stage === 'light' ? 'text-black/10' : 'text-white/15'"
              >
                {{ String(index + 1).padStart(2, '0') }}
              </span>

              <img
                v-if="unit.logo && !failedLogos.includes(unit.id)"
                :src="unit.logo"
                :alt="`${unit.name} logo`"
                loading="lazy"
                class="unit-logo relative h-28 w-full max-w-[85%] object-contain md:h-32"
                @error="handleLogoError(unit.id)"
              />
              <span
                v-else
                class="relative font-['Oswald'] text-5xl font-extrabold"
                :class="unit.stage === 'light' ? 'text-neutral-800' : 'text-white'"
              >
                {{ initials(unit.name) }}
              </span>
            </div>

            <!-- Info -->
            <div class="flex flex-1 flex-col p-7">
              <h4
                class="font-['Oswald'] text-xl font-bold uppercase italic tracking-wide text-white"
              >
                {{ unit.name }}
              </h4>

              <p
                class="mt-3 font-['Oswald'] text-sm leading-relaxed text-gray-400"
              >
                {{ unit.description }}
              </p>

              <!-- Offerings -->
              <div class="mt-5 flex flex-wrap gap-2">
                <span
                  v-for="item in unit.offerings"
                  :key="item"
                  class="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-['Oswald'] text-[10px] uppercase tracking-[0.2em] text-gray-400 transition-all duration-300 group-hover:border-white/50 group-hover:text-white"
                >
                  {{ item }}
                </span>
              </div>

              <!-- Instagram -->
              <a
                :href="unit.link"
                target="_blank"
                rel="noopener noreferrer"
                class="group/ig mt-auto inline-flex items-center justify-between gap-3 border-t border-white/10 pt-6 font-['Oswald'] text-[10px] uppercase tracking-[0.2em] text-gray-400 transition-all duration-300 hover:border-white/30 hover:text-white"
                :class="'mt-7'"
              >
                <span class="flex items-center gap-2">
                  <svg
                    class="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  {{ unit.instagram }}
                </span>
                <svg
                  class="h-4 w-4 transition-transform duration-300 group-hover/ig:translate-x-1"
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

/* Kartu: reveal + hover digabung */
.service-card {
  isolation: isolate;
}

.service-card.reveal {
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.5s ease,
    border-color 0.5s ease;
  transition-delay: var(--reveal-delay, 0s), var(--reveal-delay, 0s), 0s, 0s;
}

.service-card.reveal.is-visible:hover {
  transform: translateY(-8px);
  border-color: rgb(255 255 255 / 35%);
  box-shadow: 0 24px 48px rgb(0 0 0 / 55%);
  transition-delay: 0s;
}

/* Foto layanan: zoom pelan */
.service-photo {
  transform: scale(1.04);
  transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.service-card:hover .service-photo {
  transform: scale(1.12);
}

/* Logo unit usaha */
.unit-logo {
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.service-card:hover .unit-logo {
  transform: scale(1.06);
}

/* Teks berjalan */
.strip {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    #000 10%,
    #000 90%,
    transparent
  );
  mask-image: linear-gradient(
    to right,
    transparent,
    #000 10%,
    #000 90%,
    transparent
  );
}

.strip-track {
  display: flex;
  width: max-content;
  animation: strip-move 45s linear infinite;
}

.strip-group {
  display: flex;
  flex-shrink: 0;
  align-items: center;
}

.strip-word {
  margin-right: 2.5rem;
  font-family: 'Oswald', sans-serif;
  font-size: clamp(48px, 8vw, 96px);
  font-style: italic;
  font-weight: 800;
  line-height: 1.1;
  text-transform: uppercase;
  white-space: nowrap;
  color: transparent;
  -webkit-text-stroke: 1px rgb(255 255 255 / 30%);
}

.strip-dot {
  margin-right: 2.5rem;
  font-size: clamp(20px, 3vw, 32px);
  color: rgb(255 255 255 / 35%);
}

@keyframes strip-move {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .service-card,
  .service-photo,
  .unit-logo {
    transition: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }

  .strip-track {
    animation: none;
  }
}
</style>