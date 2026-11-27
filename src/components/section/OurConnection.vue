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

// Dua baris, selang-seling supaya kategori tercampur.
// Baris pertama jalan ke kiri, baris kedua ke kanan.
const rows: Connection[][] = [
  connections.filter((_, index) => index % 2 === 0),
  connections.filter((_, index) => index % 2 === 1),
]

// Durasi per baris (detik) -- makin besar makin pelan
const durations = [50, 60]

// 3 salinan supaya loop tetap penuh di layar lebar
const copies = [0, 1, 2]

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

    <div class="relative">
      <!-- Header -->
      <div v-reveal class="container mx-auto mb-14 px-4 text-center md:px-6">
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
      </div>

      <!-- Marquee: logo saja, berjalan terus -->
      <div class="space-y-4 md:space-y-6">
        <div
          v-for="(row, rowIndex) in rows"
          :key="rowIndex"
          class="marquee"
        >
          <div
            class="marquee-track"
            :class="rowIndex % 2 === 0 ? 'is-left' : 'is-right'"
            :style="{ '--marquee-duration': `${durations[rowIndex]}s` }"
          >
            <div
              v-for="copy in copies"
              :key="copy"
              class="marquee-group"
              :aria-hidden="copy > 0 ? 'true' : undefined"
            >
              <div
                v-for="item in row"
                :key="`${copy}-${item.id}`"
                class="logo-tile mr-5 flex h-24 w-40 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-gray-50 p-4 md:mr-6 md:h-28 md:w-48"
              >
                <img
                  v-if="item.logo && !failedLogos.includes(item.id)"
                  :src="item.logo"
                  :alt="copy === 0 ? `${item.name} logo` : ''"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  class="h-full w-full object-contain"
                  @error="handleLogoError(item.id)"
                />
                <span
                  v-else
                  class="text-center font-['Oswald'] text-sm font-semibold uppercase text-neutral-700"
                >
                  {{ item.name }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div
        v-reveal
        class="container mx-auto mt-14 flex flex-col items-center justify-between gap-5 px-4 md:flex-row md:px-6"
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

/* Marquee */
.marquee {
  overflow: hidden;
  padding: 12px 0; /* ruang untuk efek hover naik + shadow */
  /* Sisi kiri-kanan memudar ke putih */
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    #000 8%,
    #000 92%,
    transparent
  );
  mask-image: linear-gradient(
    to right,
    transparent,
    #000 8%,
    #000 92%,
    transparent
  );
}

.marquee-track {
  display: flex;
  width: max-content;
  animation-duration: var(--marquee-duration, 50s);
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.marquee-track.is-left {
  animation-name: marquee-left;
}

.marquee-track.is-right {
  animation-name: marquee-right;
}

/* Berhenti saat di-hover */
.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-group {
  display: flex;
  flex-shrink: 0;
}

/* 3 salinan -> satu putaran = 1/3 total lebar */
@keyframes marquee-left {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(-100% / 3));
  }
}

@keyframes marquee-right {
  from {
    transform: translateX(calc(-100% / 3));
  }
  to {
    transform: translateX(0);
  }
}

/* Kartu logo */
.logo-tile {
  transition:
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.4s ease,
    border-color 0.4s ease;
}

.logo-tile:hover {
  transform: translateY(-6px);
  border-color: rgb(0 0 0 / 30%);
  box-shadow: 0 16px 32px rgb(0 0 0 / 12%);
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .logo-tile {
    transition: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }

  /* Tanpa animasi: tampilkan satu set logo, rapi di tengah */
  .marquee {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .marquee-track {
    width: auto;
    animation: none !important;
    justify-content: center;
  }

  .marquee-group {
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 16px;
  }

  .marquee-group[aria-hidden='true'] {
    display: none;
  }
}
</style>