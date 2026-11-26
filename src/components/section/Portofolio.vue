<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Category, GalleryItem } from '@/data/gallery'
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

const activeCategory = ref<Category>('all')

const galleryItems: GalleryItem[] = [
  // LIGA 1
  {
    id: 1,
    image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LIGA%201-20261118T072206Z-1-001/LIGA%201/MyHome_Persija%20(12%20of%2072).jpg?updatedAt=1794987125680',
    alt: 'Aksi pertandingan sepak bola',
    title: 'Liga 1',
    description: 'Dokumentasi pertandingan Liga 1 Indonesia',
    category: 'LIGA 1',
    delay: '0.1s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5318.PNG?updatedAt=1795089970271',
  },

  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pemain sepak bola sedang bertanding',
    title: 'Liga 2',
    description: 'Dokumentasi pertandingan Liga 2',
    category: 'LIGA 2',
    delay: '0.3s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5319.PNG?updatedAt=1795089964687',
  },

  // LIGA 3
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pemain sepak bola membawa bola',
    title: 'Liga 3',
    description: 'Dokumentasi kompetisi Liga 3',
    category: 'LIGA 3',
    delay: '0.5s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5316.PNG',
  },

  // LIGA 4
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pemain sepak bola sedang beraksi',
    title: 'Liga 4',
    description: 'Dokumentasi kompetisi Liga 4',
    category: 'LIGA 4',
    delay: '0.7s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5317.PNG?updatedAt=1795688884726',
  },

  // KOMPETISI LOKAL
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80',
    alt: 'Kompetisi sepak bola lokal',
    title: 'Kompetisi Lokal',
    description: 'Dokumentasi turnamen dan kompetisi lokal',
    category: 'Kompetisi Lokal',
    delay: '0.9s',
    logo: '',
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
    image: 'https://images.unsplash.com/photo-1592094653962-4d9a3b6e1b9a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pertandingan futsal',
    title: 'Futsal',
    description: 'Momen intens pertandingan futsal indoor',
    category: 'Futsal',
    delay: '1.3s',
    logo: '',
  },

  // PADEL & TENIS
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pertandingan padel dan tenis',
    title: 'Padel & Tenis',
    description: 'Dokumentasi aksi di arena padel dan tenis',
    category: 'Padel & Tenis',
    delay: '1.5s',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/JPC.png?updatedAt=1795690239410',
  },
]

const filteredGallery = computed(() => {
  if (activeCategory.value === 'all') {
    return galleryItems
  }

  return galleryItems.filter(
    (item) => item.category === activeCategory.value
  )
})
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
      <div v-reveal class="mb-12 text-center">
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

      <!-- Grid -->
      <TransitionGroup
        name="gallery"
        tag="div"
        class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <div
          v-for="(item, index) in filteredGallery"
          :key="item.id"
          v-reveal
          class="gallery-item group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-neutral-900"
          :style="{ '--reveal-delay': `${index * 100}ms` }"
          @click="openGallery(item)"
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
            <!-- Logo badge (warna asli) -->
            <!-- Logo chip: pojok kiri atas -->
            <div
              v-if="item.logo"
              class="absolute left-4 top-4 z-10 flex h-12 items-center rounded-xl border px-3 backdrop-blur-md"
              :class="
                item.logoTone === 'light'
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
      </TransitionGroup>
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

/* Gallery card */
.gallery-item {
  isolation: isolate;
}

/* Gabungan reveal + kartu: jaga animasi fade in & delay tetap jalan */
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

/* Image: warna asli, zoom pelan saat hover */
.gallery-image {
  transform: scale(1.08);
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-item:hover .gallery-image {
  transform: scale(1);
}

/* Logo: sedikit membesar saat hover */
.gallery-logo {
  transition: transform 0.6s ease;
}

.gallery-item:hover .gallery-logo {
  transform: scale(1.05);
}

/* Overlay: gradien selalu terlihat, sedikit menguat saat hover */
.gallery-overlay {
  opacity: 0.9;
  transition: opacity 0.5s ease;
}

.gallery-item:hover .gallery-overlay {
  opacity: 1;
}

/* View Gallery link muncul saat hover */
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

/* Filter transition */
.gallery-enter-active,
.gallery-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.gallery-enter-from {
  opacity: 0;
  transform: translateY(25px) scale(0.96);
}

.gallery-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.gallery-leave-active {
  position: absolute;
}

/* Smooth grid rearrangement */
.gallery-move {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .reveal,
  .gallery-item,
  .gallery-image,
  .gallery-logo,
  .gallery-overlay,
  .gallery-link,
  .gallery-enter-active,
  .gallery-leave-active,
  .gallery-move {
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