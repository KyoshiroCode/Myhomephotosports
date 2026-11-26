<script setup lang="ts">
import { ref } from 'vue'
import { vReveal } from '@/directives/reveal'

interface Connection {
  id: number
  name: string
  category: string
  logo: string
}

const connections: Connection[] = [
  // Federasi / Kompetisi
  { id: 1, name: 'PSSI', category: 'Federasi', logo: 'https://thumb.wikimedia.org/wikipedia/id/thumb/8/83/Logo_PSSI.png/250px-Logo_PSSI.png?utm_source=id.wikipedia.org&utm_campaign=parser&utm_content=thumbnail' },
  { id: 2, name: 'iLeague', category: 'Kompetisi', logo: 'https://assets.ileague.id/uploads/images/logo/logo-color-ver.png' },
  { id: 3, name: 'BRI Liga 1', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5318.PNG?updatedAt=1795089970271' },
  { id: 4, name: 'Pegadaian Liga 2', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5319.PNG?updatedAt=1795089964687' },
  { id: 5, name: 'PNM Liga 3', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5316.PNG?updatedAt=1795688906481' },
  { id: 6, name: 'PNM Liga 4', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5317.PNG?updatedAt=1795688884726' },

  // Klub / Komunitas
  { id: 7, name: 'Sigma', category: 'Klub', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Last1.png?updatedAt=1795690244042' },
  { id: 11, name: 'PERSEBAYA', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/4.png?updatedAt=1795690210890' },
  { id: 12, name: 'Sport Photographer Jemberan', category: 'Komunitas', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/3%20FGS.jpg?updatedAt=1795690969379' },
  { id: 13, name: 'PERSID', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/10.jpeg?updatedAt=1795690192586' },
  { id: 14, name: 'PERSIJA', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/5.png?updatedAt=1795690215584' },
  { id: 15, name: 'MADURA UNITED', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/6.png?updatedAt=1795690220579' },
  { id: 16, name: 'PSBS BIAK', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/7.png?updatedAt=1795690225198' },
  { id: 17, name: 'DELTRAS FC', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/8.png?updatedAt=1795690230360' },
  { id: 19, name: 'PERSELA', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/9.png?updatedAt=1795690234804' },
  { id: 20, name: 'JEMBER PADEL CLUB', category: 'Klub Padel', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/JPC.png?updatedAt=1795690239410' },

  // Camera Brands
  { id: 8, name: 'Canon', category: 'Camera Brand', logo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Canon_wordmark.svg' },
  { id: 9, name: 'Nikon', category: 'Camera Brand', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Last4.png?updatedAt=1795690257231' },
  { id: 10, name: 'Sony', category: 'Camera Brand', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Last3.png?updatedAt=1795690252478' },
]

const failedLogos = ref<number[]>([])

const handleLogoError = (id: number): void => {
  if (!failedLogos.value.includes(id)) {
    failedLogos.value.push(id)
  }
}
</script>

<template>
  <section
    id="connection-section"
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
          Our Connections &amp; Community
        </span>

        <h2
          class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic tracking-tight md:text-6xl"
        >
          Built on Trust
        </h2>

        <div class="mx-auto mt-5 flex items-center justify-center gap-2">
          <span class="h-1 w-10 bg-black"></span>
          <span class="h-1 w-10 bg-gray-300"></span>
        </div>

        <p class="mx-auto mt-5 max-w-2xl font-['Oswald'] text-gray-600">
          Perjalanan kami tidak terlepas dari berbagai pihak: kompetisi,
          komunitas, klub, dan brand yang menjadi bagian dari ekosistem
          olahraga dan fotografi.
        </p>

        <p
          class="mx-auto mt-2 max-w-2xl font-['Oswald'] text-xs uppercase tracking-[0.2em] text-gray-500"
        >
          {{ String(connections.length).padStart(2, '0') }} trusted connections
          — connected through sports &amp; creativity
        </p>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        <div
          v-for="(item, index) in connections"
          :key="item.id"
          v-reveal
          class="connection-card group relative overflow-hidden rounded-2xl border border-black/10 bg-gray-50 p-5"
          :style="{ '--reveal-delay': `${(index % 4) * 100}ms` }"
        >
          <!-- Index number -->
          <span
            class="pointer-events-none absolute right-4 top-2 z-10 font-['Oswald'] text-4xl font-extrabold text-black/10 transition-colors duration-500 group-hover:text-black/20"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <!-- Logo plate (warna logo asli) -->
          <div
            class="relative mt-4 flex h-24 items-center justify-center rounded-xl border border-black/10 bg-white px-4 py-3"
          >
            <img
              v-if="item.logo && !failedLogos.includes(item.id)"
              :src="item.logo"
              :alt="`${item.name} logo`"
              loading="lazy"
              decoding="async"
              class="connection-logo h-full w-full object-contain"
              @error="handleLogoError(item.id)"
            />
            <span
              v-else
              class="text-center font-['Oswald'] text-sm font-semibold uppercase text-neutral-700"
            >
              {{ item.name }}
            </span>
          </div>

          <!-- Caption -->
          <div class="mt-4">
            <p
              class="truncate font-['Oswald'] text-base font-bold uppercase italic tracking-wide"
            >
              {{ item.name }}
            </p>
            <p
              class="mt-1 font-['Oswald'] text-[11px] uppercase tracking-[0.2em] text-gray-500"
            >
              {{ item.category }}
            </p>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div
        v-reveal
        class="mt-12 flex flex-col items-center justify-between gap-5 md:flex-row"
      >
        <p
          class="flex items-center gap-3 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-gray-500"
        >
          <span class="h-px w-6 bg-gray-400"></span>
          Good people. Great sport. Great stories.
        </p>

        <a
          href="#portofolio-section"
          class="group/link inline-flex items-center gap-3 rounded-full border border-black/20 px-6 py-3 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-black hover:text-white"
        >
          Explore Our Portfolio
          <svg
            class="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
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

/* Card */
.connection-card {
  isolation: isolate;
}

.connection-card.reveal {
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.5s ease,
    border-color 0.5s ease;
  transition-delay: var(--reveal-delay, 0s), var(--reveal-delay, 0s), 0s, 0s;
}

.connection-card.reveal.is-visible:hover {
  transform: translateY(-8px);
  border-color: rgb(0 0 0 / 30%);
  box-shadow: 0 20px 40px rgb(0 0 0 / 12%);
  transition-delay: 0s;
}

/* Logo: warna asli */
.connection-logo {
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.connection-card:hover .connection-logo {
  transform: scale(1.06);
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .connection-card,
  .connection-logo {
    transition: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }
}
</style>