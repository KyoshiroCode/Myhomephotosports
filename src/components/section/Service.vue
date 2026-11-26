<script setup lang="ts">
import { ref } from 'vue'
import { vReveal } from '@/directives/reveal'

interface ServiceItem {
  id: number
  title: string
  description: string
  icon: string
}

// Ikon kamera dipakai untuk semua layanan dokumentasi.
// Mau beda per item? Ganti path `icon` di tiap objek.
const cameraIcon =
  'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z'

const services: ServiceItem[] = [
  {
    id: 1,
    title: 'Dokumentasi Sepak Bola',
    description: 'Dokumentasi pertandingan, kompetisi, hingga turnamen sepak bola.',
    icon: cameraIcon,
  },
  {
    id: 2,
    title: 'Dokumentasi Minisoccer',
    description: 'Mengabadikan setiap aksi dan momen terbaik di lapangan minisoccer.',
    icon: cameraIcon,
  },
  {
    id: 3,
    title: 'Dokumentasi Futsal',
    description: 'Dokumentasi pertandingan dan kompetisi futsal dengan hasil visual berkualitas.',
    icon: cameraIcon,
  },
  {
    id: 4,
    title: 'Dokumentasi Basket',
    description: 'Mengabadikan setiap aksi, atmosfer, dan momen kompetitif di lapangan basket.',
    icon: cameraIcon,
  },
  {
    id: 5,
    title: 'Dokumentasi Padel & Tenis',
    description: 'Dokumentasi pertandingan dan aktivitas olahraga di lapangan padel maupun tenis.',
    icon: cameraIcon,
  },
  {
    id: 6,
    title: 'Dokumentasi Event Olahraga',
    description: 'Layanan dokumentasi untuk berbagai kegiatan, kompetisi, dan penyelenggaraan event olahraga.',
    icon: cameraIcon,
  },
]

interface BusinessUnit {
  id: number
  name: string
  description: string
  offerings: string[]
  instagram: string
  link: string
  logo: string
}

const businessUnits: BusinessUnit[] = [
  {
    id: 1,
    name: 'MyHome Picture',
    description: 'Jasa fotografi dan dokumentasi untuk berbagai momen spesial.',
    offerings: ['Wedding', 'Engagement', 'Graduation'],
    instagram: '@myhome.picture',
    link: 'https://www.instagram.com/myhome.picture/',
    logo: '', // TODO: isi URL logo MyHome Picture
  },
  {
    id: 2,
    name: 'BarBar PlayStation',
    description: 'Layanan penyewaan konsol game untuk kebutuhan hiburan Anda.',
    offerings: ['PlayStation 4', 'PlayStation 5', 'Nintendo Switch OLED'],
    instagram: '@ps4jember',
    link: 'https://www.instagram.com/ps4jember/',
    logo: '', // TODO: isi URL logo BarBar PlayStation
  },
  {
    id: 3,
    name: 'Rodi Jaya Persewaan Alat Pesta',
    description: 'Layanan persewaan perlengkapan pesta dan kebutuhan event.',
    offerings: ['Tenda', 'Dekorasi', 'Sound System', 'Lighting'],
    instagram: '@rodijayapap',
    link: 'https://www.instagram.com/rodijayapap/',
    logo: '', // TODO: isi URL logo Rodi Jaya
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
    class="relative overflow-hidden bg-white py-20 text-black md:py-28"
  >
    <!-- Subtle grid accent -->
    <div
      class="pointer-events-none absolute inset-0 opacity-[0.04]"
      style="
        background-image: linear-gradient(#000 1px, transparent 1px),
          linear-gradient(90deg, #000 1px, transparent 1px);
        background-size: 64px 64px;
      "
    ></div>

    <div class="container relative mx-auto px-4 md:px-6">
      <!-- Header -->
      <div v-reveal class="mb-12 text-center">
        <span
          class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-500"
        >
          Our Featured Services
        </span>

        <h2
          class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic tracking-tight md:text-6xl"
        >
          Layanan Kami
        </h2>

        <div class="mx-auto mt-5 flex items-center justify-center gap-2">
          <span class="h-1 w-10 bg-black"></span>
          <span class="h-1 w-10 bg-gray-300"></span>
        </div>

        <p class="mx-auto mt-5 max-w-2xl font-['Oswald'] text-gray-600">
          Kami menyediakan layanan dokumentasi profesional untuk berbagai
          kebutuhan olahraga.
        </p>
      </div>

      <!-- Main services -->
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(service, index) in services"
          :key="service.id"
          v-reveal
          class="service-card group relative overflow-hidden rounded-2xl border border-black/10 bg-gray-50 p-7"
          :style="{ '--reveal-delay': `${(index % 3) * 100}ms` }"
        >
          <span
            class="pointer-events-none absolute right-5 top-3 font-['Oswald'] text-5xl font-extrabold text-black/10 transition-colors duration-500 group-hover:text-black/20"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <div
            class="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-black text-white transition-transform duration-500 group-hover:scale-110"
          >
            <svg
              class="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.8"
                :d="service.icon"
              />
            </svg>
          </div>

          <h3
            class="font-['Oswald'] text-2xl font-bold uppercase italic tracking-wide"
          >
            {{ service.title }}
          </h3>

          <p class="mt-3 font-['Oswald'] leading-relaxed text-gray-600">
            {{ service.description }}
          </p>
        </div>
      </div>

      <!-- Other services -->
      <div
        v-reveal
        class="mt-16 rounded-3xl border border-black/10 bg-gray-100 p-6 md:p-12"
      >
        <div class="mb-10">
          <span
            class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-500"
          >
            Other Services
          </span>
          <h3
            class="mt-3 font-['Oswald'] text-4xl font-extrabold uppercase italic tracking-tight md:text-5xl"
          >
            Beyond Sports Photography
          </h3>
          <div class="mt-5 flex items-center gap-2">
            <span class="h-1 w-10 bg-black"></span>
            <span class="h-1 w-10 bg-gray-300"></span>
          </div>
          <p class="mt-5 max-w-2xl font-['Oswald'] text-gray-600">
            Selain dokumentasi olahraga, kami juga menghadirkan layanan lain
            melalui unit usaha yang berada dalam jaringan MyHome.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div
            v-for="(unit, index) in businessUnits"
            :key="unit.id"
            v-reveal
            class="service-card group relative flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white p-6"
            :style="{ '--reveal-delay': `${index * 100}ms` }"
          >
            <span
              class="pointer-events-none absolute right-5 top-3 font-['Oswald'] text-5xl font-extrabold text-black/10 transition-colors duration-500 group-hover:text-black/20"
            >
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <!-- Logo -->
            <div
              class="mb-6 flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-black/10 bg-gray-50 p-2"
            >
              <img
                v-if="unit.logo && !failedLogos.includes(unit.id)"
                :src="unit.logo"
                :alt="`${unit.name} logo`"
                loading="lazy"
                class="h-full w-full object-contain"
                @error="handleLogoError(unit.id)"
              />
              <span
                v-else
                class="font-['Oswald'] text-xl font-bold text-neutral-700"
              >
                {{ initials(unit.name) }}
              </span>
            </div>

            <h4
              class="font-['Oswald'] text-xl font-bold uppercase italic tracking-wide"
            >
              {{ unit.name }}
            </h4>

            <p class="mt-2 font-['Oswald'] text-sm leading-relaxed text-gray-600">
              {{ unit.description }}
            </p>

            <!-- Offerings -->
            <div class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="item in unit.offerings"
                :key="item"
                class="rounded-full border border-black/15 bg-gray-50 px-3 py-1 font-['Oswald'] text-[11px] uppercase tracking-[0.15em] text-gray-700"
              >
                {{ item }}
              </span>
            </div>

            <!-- Instagram -->
            <a
              :href="unit.link"
              target="_blank"
              rel="noopener noreferrer"
              class="group/ig mt-auto inline-flex items-center justify-between gap-3 border-t border-black/10 pt-4 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-black"
              :class="'mt-6'"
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

/* Card: reveal + hover digabung */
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
  border-color: rgb(0 0 0 / 30%);
  box-shadow: 0 20px 40px rgb(0 0 0 / 12%);
  transition-delay: 0s;
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .service-card {
    transition: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }
}
</style>