<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { GalleryItem } from '@/data/gallery'
import { vReveal } from '@/directives/reveal'

const router = useRouter()

const openGallery = (item: GalleryItem): void => {
  router.push({
    path: '/picture',
    query: {
      category: item.category,
    },
  })
}

const galleryItems: GalleryItem[] = [
  // LIGA 1
  {
    id: 1,
    image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(68%20of%2072).jpg?updatedAt=1795874786502',
    alt: 'Aksi pertandingan sepak bola',
    title: 'BRI Super League',
    description: 'Dokumentasi pertandingan BRI Super League',
    category: 'LIGA 1',
    delay: '0.1s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/liga%201.png?updatedAt=1795773472739',
  },

  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pemain sepak bola sedang bertanding',
    title: 'Pegadaian Championship',
    description: 'Dokumentasi pertandingan Pegadaian Championship',
    category: 'LIGA 2',
    delay: '0.3s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/liga%202.png?updatedAt=1795773473121',
  },

  // LIGA 3
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pemain sepak bola membawa bola',
    title: 'PNM Liga Nusantara',
    description: 'Dokumentasi kompetisi PNM Liga Nusantara',
    category: 'LIGA 3',
    delay: '0.5s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/liga%203.png?updatedAt=1795773474106',
  },

  // LIGA 4
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pemain sepak bola sedang beraksi',
    title: 'Piala Presiden Liga 4',
    description: 'Dokumentasi kompetisi Piala Presiden Liga 4',
    category: 'LIGA 4',
    delay: '0.7s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5317.PNG?updatedAt=1795688884726',
  },
  // PADEL
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pertandingan padel dan tenis',
    title: 'Padel & Tenis',
    description: 'Dokumentasi aksi di arena padel dan tenis',
    category: 'Padel',
    delay: '1.5s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/JPC.png?updatedAt=1795690239410',
  },

  
  // MINISOCCER
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pertandingan minisoccer',
    title: 'Minisoccer',
    description: 'Aksi cepat dan dinamis di lapangan minisoccer',
    category: 'Minisoccer',
    delay: '1.1s',
    logo: '',
  },

  // FUTSAL
  {
    id: 7,
    image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/futsal/SCRL_0152.jpg?updatedAt=1795872487058',
    alt: 'Pertandingan futsal',
    title: 'Futsal',
    description: 'Momen intens pertandingan futsal indoor',
    category: 'Futsal',
    delay: '1.3s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/GKV80_Federasi%20Futsal%20Indonesia%20(FFI)-logobase.net.png?updatedAt=1795773473974',
  },

  // KOMPETISI LOKAL
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80',
    alt: 'Kompetisi sepak bola lokal',
    title: 'Kompetisi Lokal',
    description: 'Dokumentasi turnamen dan kompetisi lokal',
    category: 'Kompetisi Lokal',
    delay: '0.9s',
    logo: '',
  },
]

// Teks untuk 4 liga (zigzag di desktop). Key = category di data di atas.
const leagueContent: Record<string, { name: string; summary: string }> = {
  'LIGA 1': {
    name: 'BRI Super League',
    summary:
      'Kompetisi sepak bola kasta tertinggi Indonesia yang mempertemukan klub-klub profesional terbaik dalam persaingan memperebutkan gelar juara nasional.',
  },
  'LIGA 2': {
    name: 'Pegadaian Championship',
    summary:
      'Kompetisi sepak bola kasta kedua Indonesia yang menjadi ajang persaingan klub profesional untuk meraih promosi ke kasta tertinggi.',
  },
  'LIGA 3': {
    name: 'PNM Liga Nusantara',
    summary:
      'Kompetisi sepak bola nasional yang mempertemukan klub-klub dari berbagai daerah sebagai wadah pengembangan dan persaingan talenta sepak bola Indonesia.',
  },
  'LIGA 4': {
    name: 'Piala Presiden Liga 4',
    summary:
      'Kompetisi sepak bola yang menjadi wadah bagi klub-klub daerah untuk berkompetisi sekaligus mengembangkan potensi sepak bola lokal.',
  },
}

const isLeague = (item: GalleryItem): boolean => item.category in leagueContent

const leagueItems = galleryItems.filter(isLeague)

// Warna plate logo. Logo liga default putih (didesain untuk background terang),
// logo lainnya default gelap. Override per item lewat field logoTone.
const toneOf = (item: GalleryItem): 'light' | 'dark' =>
  item.logoTone ?? (isLeague(item) ? 'light' : 'dark')
</script>

<template>
  <section
    id="portofolio-section"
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
      <!-- Header -->
      <div v-reveal class="mb-12 text-center lg:mb-20">
        <span
          class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-400"
        >
          Our Works &amp; Experiences
        </span>

        <h2
          class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic tracking-tight md:text-6xl"
        >
          Portfolio
        </h2>

        <div class="mx-auto mt-5 flex items-center justify-center gap-2">
          <span class="h-1 w-10 bg-white"></span>
          <span class="h-1 w-10 bg-gray-600"></span>
        </div>

        <p class="mx-auto mt-5 max-w-2xl font-['Oswald'] text-gray-400">
          Perjalanan dan pengalaman kami dalam mendokumentasikan berbagai
          kompetisi, pertandingan, dan event olahraga.
        </p>

        <p
          class="mx-auto mt-2 max-w-2xl font-['Oswald'] text-xs uppercase tracking-[0.2em] text-gray-500"
        >
          Capturing action, emotion, and atmosphere from the Indonesian Super
          League
        </p>
      </div>

      <!-- ==================== DESKTOP: ZIGZAG LIGA (gambar polos) ==================== -->
      <div class="hidden space-y-24 lg:block">
        <article
          v-for="(item, index) in leagueItems"
          :key="item.id"
          class="grid grid-cols-2 items-center gap-16"
        >
          <!-- Gambar: tanpa logo / teks -->
          <div
            v-reveal
            class="zig-image group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-neutral-900"
            :class="index % 2 === 0 ? 'zig-from-left' : 'zig-from-right order-2'"
            role="button"
            tabindex="0"
            :aria-label="`Buka galeri ${leagueContent[item.category]?.name}`"
            @click="openGallery(item)"
            @keydown.enter="openGallery(item)"
          >
            <img
              :src="item.image"
              :alt="item.alt"
              loading="lazy"
              class="zig-photo h-96 w-full object-cover"
            />
          </div>

          <!-- Teks + logo di sisi gambar -->
          <div
            v-reveal
            :class="index % 2 === 0 ? 'zig-from-right' : 'zig-from-left'"
            style="--reveal-delay: 150ms"
          >
            <div class="flex items-center gap-5">
              <span
                class="font-['Oswald'] text-7xl font-extrabold leading-none text-white/20"
              >
                {{ String(index + 1).padStart(2, '0') }}
              </span>

              <div
                v-if="item.logo"
                class="flex h-20 items-center rounded-xl border px-4"
                :class="
                  toneOf(item) === 'dark'
                    ? 'border-white/15 bg-black/40'
                    : 'border-black/10 bg-white'
                "
              >
                <img
                  :src="item.logo"
                  :alt="`Logo ${leagueContent[item.category]?.name}`"
                  loading="lazy"
                  class="h-14 w-auto object-contain"
                />
              </div>
            </div>

            <h3
              class="mt-6 font-['Oswald'] text-4xl font-extrabold uppercase italic tracking-tight"
            >
              {{ leagueContent[item.category]?.name }}
            </h3>

            <div class="mt-4 flex items-center gap-2">
              <span class="h-1 w-10 bg-white"></span>
              <span class="h-1 w-10 bg-gray-600"></span>
            </div>

            <p
              class="mt-5 max-w-xl font-['Oswald'] text-lg leading-relaxed text-gray-400"
            >
              {{ leagueContent[item.category]?.summary }}
            </p>

            <button
              type="button"
              class="group/btn mt-7 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-black"
              @click="openGallery(item)"
            >
              View Gallery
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
            </button>
          </div>
        </article>
      </div>

      <!-- Pemisah "More Coverage" (hanya desktop) -->
      <div v-reveal class="mb-8 mt-28 hidden items-center gap-4 lg:flex">
        <span class="h-px flex-1 bg-white/10"></span>
        <span
          class="font-['Oswald'] text-xs uppercase tracking-[0.35em] text-gray-400"
        >
          More Coverage
        </span>
        <span class="h-px flex-1 bg-white/10"></span>
      </div>

      <!--
        GRID KARTU
        - Mobile/tablet: semua 8 kartu (gambar + logo + teks), seperti sebelum zigzag
        - Desktop: kartu liga disembunyikan (sudah di zigzag), sisanya berjajar
      -->
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(item, index) in galleryItems"
          :key="item.id"
          v-reveal
          class="gallery-item group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-neutral-900"
          :class="{ 'lg:hidden': isLeague(item) }"
          :style="{ '--reveal-delay': `${(index % 4) * 100}ms` }"
          role="button"
          tabindex="0"
          @click="openGallery(item)"
          @keydown.enter="openGallery(item)"
        >
          <img
            :src="item.image"
            :alt="item.alt"
            loading="lazy"
            class="gallery-image h-72 w-full object-cover"
          />

          <!-- Index number -->
          <span
            class="pointer-events-none absolute right-4 top-3 font-['Oswald'] text-5xl font-extrabold text-white/30 transition-colors duration-500 group-hover:text-white/60"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <!-- Overlay -->
          <div
            class="gallery-overlay absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/50 to-transparent p-6"
          >
            <!-- Logo chip: pojok kiri atas -->
            <div
              v-if="item.logo"
              class="absolute left-4 top-4 z-10 flex h-12 items-center rounded-xl border px-3 backdrop-blur-md"
              :class="
                toneOf(item) === 'light'
                  ? 'border-black/10 bg-white/90'
                  : 'border-white/15 bg-black/40'
              "
            >
              <img
                :src="item.logo"
                :alt="`${item.title} logo`"
                loading="lazy"
                class="gallery-logo h-10 w-auto object-contain"
              />
            </div>

            <p
              class="font-['Oswald'] text-2xl font-bold uppercase italic tracking-wide"
            >
              {{ item.title }}
            </p>

            <p class="mt-1 text-sm text-gray-300">
              {{ item.description }}
            </p>

            <span
              class="gallery-link mt-4 inline-flex items-center gap-2 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-white"
            >
              View Gallery
              <svg
                class="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 12h14m-7-7 7 7-7 7"
                />
              </svg>
            </span>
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

/* Zigzag: masuk dari samping di desktop */
@media (min-width: 1024px) {
  .zig-from-left.reveal {
    transform: translateX(-56px);
  }

  .zig-from-right.reveal {
    transform: translateX(56px);
  }

  .zig-from-left.reveal.is-visible,
  .zig-from-right.reveal.is-visible {
    transform: translateX(0);
  }
}

/* Foto zigzag: zoom pelan saat hover */
.zig-image {
  isolation: isolate;
  transition: border-color 0.5s ease;
}

.zig-image:hover {
  border-color: rgb(255 255 255 / 30%);
}

.zig-photo {
  transform: scale(1.06);
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.zig-image:hover .zig-photo {
  transform: scale(1);
}

/* Kartu */
.gallery-item {
  isolation: isolate;
}

.gallery-item.reveal {
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.5s ease,
    border-color 0.5s ease;
  transition-delay: var(--reveal-delay, 0s), var(--reveal-delay, 0s), 0s, 0s;
}

.gallery-item.reveal.is-visible:hover {
  transform: translateY(-8px);
  border-color: rgb(255 255 255 / 30%);
  box-shadow: 0 20px 40px rgb(0 0 0 / 40%);
  transition-delay: 0s;
}

.gallery-image {
  transform: scale(1.08);
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-item:hover .gallery-image {
  transform: scale(1);
}

.gallery-logo {
  transition: transform 0.6s ease;
}

.gallery-item:hover .gallery-logo {
  transform: scale(1.05);
}

.gallery-overlay {
  opacity: 0.9;
  transition: opacity 0.5s ease;
}

.gallery-item:hover .gallery-overlay {
  opacity: 1;
}

/* "View Gallery" muncul saat hover */
.gallery-link {
  opacity: 0;
  transform: translateY(10px);
  transition:
    opacity 0.4s ease 0.1s,
    transform 0.4s ease 0.1s;
}

.gallery-item:hover .gallery-link {
  opacity: 1;
  transform: translateY(0);
}

/* Layar sentuh tidak punya hover -> selalu tampil */
@media (hover: none) {
  .gallery-link {
    opacity: 1;
    transform: none;
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .reveal,
  .zig-image,
  .zig-photo,
  .gallery-item,
  .gallery-image,
  .gallery-logo,
  .gallery-overlay,
  .gallery-link {
    transition: none !important;
    animation: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }

  .gallery-overlay,
  .gallery-link {
    opacity: 1;
  }
}
</style>