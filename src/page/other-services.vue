<script setup lang="ts">
import { ref } from 'vue'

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

const bookViaWhatsApp = (serviceTitle: string): void => {
  const phoneNumber = '6285815564801'
  const message = `Halo MyHome Photosports! Saya tertarik untuk layanan "${serviceTitle}". Mohon info detailnya.`
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section id="other-services-section" class="relative overflow-hidden bg-black py-20 text-white md:py-28">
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

      <!-- Grid -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div
          v-for="service in otherServices"
          :key="service.id"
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

            <button
              @click="bookViaWhatsApp(service.title)"
              class="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white px-5 py-2 font-['Oswald'] text-xs uppercase tracking-wider text-white transition-all duration-300 hover:bg-white hover:text-black"
            >
              Konsultasi
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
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