<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()

interface ServiceItem {
  id: number
  title: string
  description: string
  icon: string
}

const services: ServiceItem[] = [
  {
    id: 1,
    title: 'Dokumentasi Sepak Bola',
    description: 'Dokumentasi pertandingan, kompetisi, hingga turnamen sepak bola.',
    icon: 'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z',
  },
  {
    id: 2,
    title: 'Dokumentasi Minisoccer',
    description: 'Mengabadikan setiap aksi dan momen terbaik di lapangan minisoccer.',
    icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z',
  },
  {
    id: 3,
    title: 'Dokumentasi Futsal',
    description: 'Dokumentasi pertandingan dan kompetisi futsal dengan hasil visual berkualitas.',
    icon: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
  },
  {
    id: 4,
    title: 'Dokumentasi Basket',
    description: 'Mengabadikan setiap aksi, atmosfer, dan momen kompetitif di lapangan basket.',
    icon: 'M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z',
  },
  {
    id: 5,
    title: 'Dokumentasi Padel & Tenis',
    description: 'Dokumentasi pertandingan dan aktivitas olahraga di lapangan padel maupun tenis.',
    icon: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10 10-4.477 10-10zm-2 0c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8zm-9-6v6l5 3-.5 1-6-3.5V6h1.5z',
  },
  {
    id: 6,
    title: 'Dokumentasi Event Olahraga',
    description: 'Layanan dokumentasi untuk berbagai kegiatan, kompetisi, dan penyelenggaraan event olahraga.',
    icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9zM9 22V12h6v10',
  },
]

interface OtherServiceItem {
  id: number
  title: string
  description: string
  instagram: string
  website: string
  logo: string
}

const otherServices: OtherServiceItem[] = [
  {
    id: 1,
    title: 'MyHome Picture',
    description: 'Jasa fotografi dan dokumentasi untuk berbagai momen spesial. Wedding, Engagement & Graduation.',
    instagram: '@myhome.picture',
    website: 'https://www.instagram.com/myhome.picture/',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5318.PNG?updatedAt=1795089970271',
  },
  {
    id: 2,
    title: 'BarBar PlayStation',
    description: 'Layanan penyewaan konsol game untuk kebutuhan hiburan Anda. PlayStation 4, PlayStation 5 & Nintendo Switch OLED.',
    instagram: '@ps4jember',
    website: 'https://www.instagram.com/ps4jember/',
    logo: 'https://cdn.simpleicons.org/playstation/000000',
  },
  {
    id: 3,
    title: 'Rodi Jaya Persewaan Alat Pesta',
    description: 'Layanan persewaan perlengkapan pesta dan kebutuhan event. Tenda, Dekorasi, Sound System & Lighting.',
    instagram: '@rodijayapap',
    website: 'https://www.instagram.com/rodijayapap/',
    logo: '',
  },
]
</script>

<template>
  <section id="services-section" class="relative overflow-hidden bg-black py-20 text-white md:py-28">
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
      <!-- Header -->
      <div class="mb-12 text-center">
        <span
          class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-400"
        >
          Our Featured Services
        </span>

        <h2
          class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic tracking-tight md:text-6xl"
        >
          Layanan Kami
        </h2>

        <div class="mx-auto mt-5 flex items-center justify-center gap-2">
          <span class="h-1 w-10 bg-white"></span>
          <span class="h-1 w-10 bg-gray-600"></span>
        </div>

        <p class="mx-auto mt-5 max-w-2xl font-['Oswald'] text-gray-400">
          Kami menyediakan layanan dokumentasi profesional untuk berbagai
          kebutuhan olahraga.
        </p>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="service in services"
          :key="service.id"
          class="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 p-6 transition-all duration-300 hover:border-white/30 hover:translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
        >
          <div class="w-14 h-14 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-white group-hover:text-black">
            <svg
              class="w-7 h-7 fill-current"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path :d="service.icon" />
            </svg>
          </div>

          <h3
            class="font-['Oswald'] text-2xl font-bold uppercase italic tracking-wide mb-2 group-hover:text-white transition-colors"
          >
            {{ service.title }}
          </h3>

          <p class="text-sm text-gray-400 leading-relaxed">
            {{ service.description }}
          </p>
        </div>
      </div>
    </div>

    <!-- OTHER SERVICES -->
    <section class="py-20 md:py-28 relative overflow-hidden bg-black">
      <div class="container relative mx-auto px-4 md:px-6">
        <div class="mb-12 text-center">
          <span
            class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-400"
          >
            Beyond Sports Photography
          </span>

          <h2
            class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic tracking-tight md:text-6xl"
          >
            Other Services
          </h2>

          <div class="mx-auto mt-5 flex items-center justify-center gap-2">
            <span class="h-1 w-10 bg-white"></span>
            <span class="h-1 w-10 bg-gray-600"></span>
          </div>

          <p class="mx-auto mt-5 max-w-2xl font-['Oswald'] text-gray-400">
            Selain dokumentasi olahraga, kami juga menghadirkan layanan lain
            melalui unit usaha yang berada dalam jaringan MyHome.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div
            v-for="service in otherServices"
            :key="service.id"
            @click="router.push('/other-services')"
            class="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 p-6 flex flex-col transition-all duration-300 hover:border-white/30 hover:translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
          >
            <!-- Logo Badge -->
            <div v-if="service.logo" class="flex items-center justify-center mb-5">
              <div
                class="relative flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm"
              >
                <img
                  :src="service.logo"
                  :alt="service.title"
                  loading="lazy"
                  class="gallery-logo h-10 w-auto object-contain grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:brightness-110"
                />
                <div
                  class="absolute inset-0 rounded-xl border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                ></div>
              </div>
            </div>

            <h3
              class="font-['Oswald'] text-xl font-bold uppercase italic tracking-wide mb-2 group-hover:text-white transition-colors"
            >
              {{ service.title }}
            </h3>

            <p class="text-sm text-gray-400 leading-relaxed mb-5 flex-1">
              {{ service.description }}
            </p>

            <div class="mt-auto pt-4 space-y-3">
              <a
                :href="service.website"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors"
              >
                <span class="flex h-6 w-6 items-center justify-center rounded-full border border-gray-600 text-white bg-black">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
                {{ service.instagram }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </section>
</template>

<style scoped>
/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
}
</style>