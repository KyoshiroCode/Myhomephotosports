<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { vReveal } from '@/directives/reveal'

const route = useRoute()
const router = useRouter()

const goToHome = (): void => {
  router.push('/')
}

// Kategori disamakan dengan kartu di section Portfolio,
// supaya klik "Minisoccer", "Futsal", dst. langsung membuka kategori yang benar.
type Category =
  | 'all'
  | 'LIGA 1'
  | 'LIGA 2'
  | 'LIGA 3'
  | 'LIGA 4'
  | 'Kompetisi Lokal'
  | 'Minisoccer'
  | 'Futsal'
  | 'Padel & Tenis'
  | 'event'
  | 'portrait'

interface GalleryItem {
  id: number
  image: string
  title: string
  category: Exclude<Category, 'all'>
  location: string
  description: string
  size: string
}

const activeCategory = ref<Category>('all')
const selectedIndex = ref<number | null>(null)

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Liga 1', value: 'LIGA 1' },
  { label: 'Liga 2', value: 'LIGA 2' },
  { label: 'Liga 3', value: 'LIGA 3' },
  { label: 'Liga 4', value: 'LIGA 4' },
  { label: 'Kompetisi Lokal', value: 'Kompetisi Lokal' },
  { label: 'Minisoccer', value: 'Minisoccer' },
  { label: 'Futsal', value: 'Futsal' },
  { label: 'Padel & Tenis', value: 'Padel & Tenis' },
  { label: 'Event', value: 'event' },
  { label: 'Portrait', value: 'portrait' },
]

const galleryItems: GalleryItem[] = [
  // ==================== LIGA 1 ====================
  { id: 1, image: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85', title: 'Football Action', category: 'LIGA 1', location: 'Liga 1 Indonesia', description: 'Momen duel dan aksi pemain di tengah pertandingan.', size: 'row-span-2' },
  { id: 2, image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=85', title: 'Match Day', category: 'LIGA 1', location: 'Liga 1 Indonesia', description: 'Suasana pertandingan sepak bola profesional.', size: '' },
  { id: 3, image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1200&q=85', title: 'The Striker', category: 'LIGA 1', location: 'Liga 1 Indonesia', description: 'Aksi pemain saat membawa bola menuju gawang.', size: '' },
  { id: 4, image: 'https://images.unsplash.com/photo-1508098682722-e99c643e7f0b?auto=format&fit=crop&w=1200&q=85', title: 'The Competition', category: 'LIGA 1', location: 'Liga 1 Indonesia', description: 'Persaingan sengit dalam pertandingan.', size: '' },

  // ==================== LIGA 2 ====================
  { id: 5, image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=85', title: 'Team Spirit', category: 'LIGA 2', location: 'Liga 2 Indonesia', description: 'Kerja sama dan semangat para pemain.', size: 'row-span-2' },
  { id: 6, image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1200&q=85', title: 'On The Field', category: 'LIGA 2', location: 'Liga 2 Indonesia', description: 'Momen pertandingan di atas lapangan.', size: '' },
  { id: 7, image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=85', title: 'The Challenge', category: 'LIGA 2', location: 'Liga 2 Indonesia', description: 'Perjuangan pemain dalam merebut bola.', size: '' },
  { id: 8, image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85', title: 'Match Atmosphere', category: 'LIGA 2', location: 'Liga 2 Indonesia', description: 'Suasana dan atmosfer pertandingan.', size: '' },

  // ==================== LIGA 3 ====================
  { id: 9, image: 'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=1200&q=85', title: 'Championship', category: 'LIGA 3', location: 'Liga 3 Indonesia', description: 'Dokumentasi kompetisi sepak bola.', size: 'row-span-2' },
  { id: 10, image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1200&q=85', title: 'The Game', category: 'LIGA 3', location: 'Liga 3 Indonesia', description: 'Aksi dan momen selama pertandingan.', size: '' },
  { id: 11, image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85', title: 'Football Ground', category: 'LIGA 3', location: 'Liga 3 Indonesia', description: 'Dokumentasi suasana lapangan.', size: '' },
  { id: 12, image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=1200&q=85', title: 'Final Whistle', category: 'LIGA 3', location: 'Liga 3 Indonesia', description: 'Momen penting dalam kompetisi.', size: '' },

  // ==================== LIGA 4 ====================
  { id: 13, image: 'https://images.unsplash.com/photo-1508098682722-e99c643e7f0b?auto=format&fit=crop&w=1200&q=85', title: 'Rising Stars', category: 'LIGA 4', location: 'Liga 4 Indonesia', description: 'Perjuangan para pemain dalam kompetisi.', size: 'row-span-2' },
  { id: 14, image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1200&q=85', title: 'Young Talent', category: 'LIGA 4', location: 'Liga 4 Indonesia', description: 'Aksi pemain muda di lapangan.', size: '' },
  { id: 15, image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=85', title: 'Game On', category: 'LIGA 4', location: 'Liga 4 Indonesia', description: 'Momen pertandingan penuh semangat.', size: '' },
  { id: 16, image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=85', title: 'United Team', category: 'LIGA 4', location: 'Liga 4 Indonesia', description: 'Kekompakan dan kebersamaan tim.', size: '' },

  // ==================== KOMPETISI LOKAL (placeholder, ganti dengan foto asli) ====================
  { id: 25, image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85', title: 'Local Cup', category: 'Kompetisi Lokal', location: 'Kompetisi Lokal', description: 'Dokumentasi turnamen dan kompetisi lokal.', size: 'row-span-2' },
  { id: 26, image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1200&q=85', title: 'Community Match', category: 'Kompetisi Lokal', location: 'Kompetisi Lokal', description: 'Semangat pertandingan antar komunitas.', size: '' },

  // ==================== MINISOCCER (placeholder, ganti dengan foto asli) ====================
  { id: 27, image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=1200&q=85', title: 'Fast Play', category: 'Minisoccer', location: 'Minisoccer', description: 'Aksi cepat dan dinamis di lapangan minisoccer.', size: 'row-span-2' },
  { id: 28, image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1200&q=85', title: 'Small Field Big Game', category: 'Minisoccer', location: 'Minisoccer', description: 'Intensitas pertandingan di lapangan kecil.', size: '' },

  // ==================== FUTSAL (placeholder, ganti dengan foto asli) ====================
  { id: 29, image: 'https://images.unsplash.com/photo-1592094653962-4d9a3b6e1b9a?auto=format&fit=crop&w=1200&q=85', title: 'Indoor Action', category: 'Futsal', location: 'Futsal', description: 'Momen intens pertandingan futsal indoor.', size: 'row-span-2' },
  { id: 30, image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=85', title: 'Futsal Night', category: 'Futsal', location: 'Futsal', description: 'Atmosfer pertandingan futsal malam hari.', size: '' },

  // ==================== PADEL & TENIS (placeholder, ganti dengan foto asli) ====================
  { id: 31, image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1200&q=85', title: 'Court Session', category: 'Padel & Tenis', location: 'Padel & Tenis', description: 'Dokumentasi aksi di arena padel dan tenis.', size: 'row-span-2' },
  { id: 32, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85', title: 'Match Point', category: 'Padel & Tenis', location: 'Padel & Tenis', description: 'Fokus dan ketegangan di titik penentu.', size: '' },

  // ==================== EVENT ====================
  { id: 17, image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85', title: 'Running Festival', category: 'event', location: 'Sport Event', description: 'Dokumentasi kegiatan olahraga lari.', size: 'row-span-2' },
  { id: 18, image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85', title: 'Marathon Day', category: 'event', location: 'Marathon Event', description: 'Perjuangan peserta mencapai garis akhir.', size: '' },
  { id: 19, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85', title: 'Sports Festival', category: 'event', location: 'Sport Event', description: 'Suasana kegiatan dan kompetisi olahraga.', size: '' },
  { id: 20, image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=85', title: 'Cycling Event', category: 'event', location: 'Community Event', description: 'Dokumentasi kegiatan olahraga komunitas.', size: '' },

  // ==================== PORTRAIT ====================
  { id: 21, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85', title: 'Athlete Profile', category: 'portrait', location: 'Sport Portrait', description: 'Potret individu dengan karakter yang kuat.', size: 'row-span-2' },
  { id: 22, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85', title: 'Personal Portrait', category: 'portrait', location: 'Portrait Session', description: 'Dokumentasi potret personal.', size: '' },
  { id: 23, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', title: 'The Athlete', category: 'portrait', location: 'Sport Portrait', description: 'Potret dengan pendekatan editorial.', size: '' },
  { id: 24, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85', title: 'Character Study', category: 'portrait', location: 'Portrait Session', description: 'Menampilkan ekspresi dan karakter subjek.', size: '' },
]

/* ---------- Kategori <-> URL ---------- */
const validCategories: Category[] = categories.map((c) => c.value)

const syncCategory = (): void => {
  const q = route.query.category

  activeCategory.value =
    typeof q === 'string' && validCategories.includes(q as Category)
      ? (q as Category)
      : 'all'

  selectedIndex.value = null
}

watch(() => route.query.category, syncCategory, { immediate: true })

const setCategory = (category: Category): void => {
  router.replace({
    query: category === 'all' ? {} : { category },
  })
}

const filteredGallery = computed(() =>
  activeCategory.value === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory.value)
)

/* ---------- Lightbox ---------- */
const selectedImage = computed(() =>
  selectedIndex.value === null
    ? null
    : (filteredGallery.value[selectedIndex.value] ?? null)
)

const openLightbox = (index: number): void => {
  selectedIndex.value = index
}

const closeLightbox = (): void => {
  selectedIndex.value = null
}

const showNext = (): void => {
  if (selectedIndex.value === null) return
  selectedIndex.value = (selectedIndex.value + 1) % filteredGallery.value.length
}

const showPrev = (): void => {
  if (selectedIndex.value === null) return
  const total = filteredGallery.value.length
  selectedIndex.value = (selectedIndex.value - 1 + total) % total
}

const onKeydown = (e: KeyboardEvent): void => {
  if (selectedIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') showNext()
  if (e.key === 'ArrowLeft') showPrev()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <section
    id="gallery"
    class="relative overflow-hidden bg-white pb-20 pt-32 text-black md:pb-28"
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
        <button
          type="button"
          class="mb-8 inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-2.5 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-black hover:text-white"
          @click="goToHome"
        >
          <svg
            class="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Home
        </button>

        <div>
          <span
            class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-500"
          >
            Our Photography
          </span>

          <h2
            class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic tracking-tight md:text-6xl"
          >
            Our Gallery
          </h2>

          <div class="mx-auto mt-5 flex items-center justify-center gap-2">
            <span class="h-1 w-10 bg-black"></span>
            <span class="h-1 w-10 bg-gray-300"></span>
          </div>

          <p class="mx-auto mt-5 max-w-xl font-['Oswald'] text-gray-600">
            Setiap momen memiliki cerita. Lihat berbagai hasil dokumentasi
            olahraga yang telah kami abadikan.
          </p>
        </div>
      </div>

      <!-- Filter -->
      <div v-reveal class="mb-4 flex flex-wrap justify-center gap-2.5">
        <button
          v-for="category in categories"
          :key="category.value"
          type="button"
          :class="[
            'rounded-full border px-5 py-2 font-[Oswald] text-xs uppercase tracking-[0.2em] transition-all duration-300',
            activeCategory === category.value
              ? 'border-black bg-black text-white'
              : 'border-black/15 bg-white text-gray-600 hover:border-black hover:text-black',
          ]"
          @click="setCategory(category.value)"
        >
          {{ category.label }}
        </button>
      </div>

      <p
        class="mb-10 text-center font-['Oswald'] text-xs uppercase tracking-[0.25em] text-gray-500"
      >
        {{ String(filteredGallery.length).padStart(2, '0') }} Photos
      </p>

      <!-- Grid -->
      <TransitionGroup
        name="gallery"
        tag="div"
        class="grid auto-rows-[250px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <div
          v-for="(item, index) in filteredGallery"
          :key="item.id"
          v-reveal
          :class="[
            'gallery-item group relative cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-gray-100',
            item.size,
          ]"
          :style="{ '--reveal-delay': `${(index % 6) * 80}ms` }"
          role="button"
          tabindex="0"
          :aria-label="`Buka foto ${item.title}`"
          @click="openLightbox(index)"
          @keydown.enter="openLightbox(index)"
        >
          <img
            :src="item.image"
            :alt="item.title"
            loading="lazy"
            class="gallery-image h-full w-full object-cover"
          />

          <!-- Index number -->
          <span
            class="pointer-events-none absolute right-4 top-3 font-['Oswald'] text-5xl font-extrabold text-white/30 transition-colors duration-500 group-hover:text-white/60"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <!-- Overlay -->
          <div
            class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-6 opacity-90 transition-opacity duration-500 group-hover:opacity-100"
          >
            <span
              class="font-['Oswald'] text-xs uppercase tracking-[0.2em] text-gray-300"
            >
              {{ item.location }}
            </span>

            <h3
              class="mt-2 font-['Oswald'] text-2xl font-bold uppercase italic tracking-wide text-white"
            >
              {{ item.title }}
            </h3>

            <div class="mt-3 flex items-center justify-between">
              <span
                class="font-['Oswald'] text-xs uppercase tracking-[0.2em] text-white"
              >
                View Photo
              </span>

              <span
                class="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-black"
              >
                <svg
                  class="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 3h6v6m-11 5L21 3M5 7H3v14h14v-2"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </TransitionGroup>

      <!-- Empty state -->
      <div
        v-if="filteredGallery.length === 0"
        class="py-20 text-center font-['Oswald'] uppercase tracking-[0.2em] text-gray-400"
      >
        No photos available.
      </div>

      <!-- Bottom -->
      <div
        class="mt-16 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 md:flex-row"
      >
        <p
          class="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500"
        >
          MyHome Photosports — Professional Sports Photography
        </p>

        <p
          class="font-['Oswald'] text-sm font-bold uppercase tracking-widest text-black"
        >
          Every Picture Tells A Story.
        </p>
      </div>
    </div>

    <!-- Lightbox -->
    <Transition name="lightbox">
      <div
        v-if="selectedImage"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-10"
        @click.self="closeLightbox"
      >
        <!-- Close -->
        <button
          type="button"
          aria-label="Tutup preview"
          class="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:bg-white hover:text-black"
          @click="closeLightbox"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <!-- Prev -->
        <button
          v-if="filteredGallery.length > 1"
          type="button"
          aria-label="Foto sebelumnya"
          class="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:bg-white hover:text-black md:left-6"
          @click="showPrev"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Next -->
        <button
          v-if="filteredGallery.length > 1"
          type="button"
          aria-label="Foto berikutnya"
          class="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:bg-white hover:text-black md:right-6"
          @click="showNext"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div class="lightbox-panel flex w-full max-w-5xl flex-col items-center">
          <img
            :src="selectedImage.image"
            :alt="selectedImage.title"
            class="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
          />

          <div class="mt-6 text-center">
            <span
              class="font-['Oswald'] text-xs uppercase tracking-[0.3em] text-gray-400"
            >
              {{ selectedImage.location }}
              <template v-if="selectedIndex !== null">
                — {{ String(selectedIndex + 1).padStart(2, '0') }} /
                {{ String(filteredGallery.length).padStart(2, '0') }}
              </template>
            </span>

            <h3
              class="mt-2 font-['Oswald'] text-3xl font-extrabold uppercase italic tracking-tight text-white"
            >
              {{ selectedImage.title }}
            </h3>

            <p class="mt-2 font-['Oswald'] text-sm text-gray-400">
              {{ selectedImage.description }}
            </p>
          </div>
        </div>
      </div>
    </Transition>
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
  border-color: rgb(0 0 0 / 30%);
  box-shadow: 0 20px 40px rgb(0 0 0 / 18%);
  transition-delay: 0s;
}

/* Gambar: warna asli, zoom pelan saat hover */
.gallery-image {
  transform: scale(1.04);
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-item:hover .gallery-image {
  transform: scale(1.1);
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

.gallery-move {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Lightbox */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}

.lightbox-enter-active .lightbox-panel,
.lightbox-leave-active .lightbox-panel {
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

.lightbox-enter-from .lightbox-panel,
.lightbox-leave-to .lightbox-panel {
  transform: scale(0.96);
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .gallery-item,
  .gallery-image,
  .gallery-enter-active,
  .gallery-leave-active,
  .gallery-move,
  .lightbox-enter-active,
  .lightbox-leave-active,
  .lightbox-panel {
    transition: none !important;
    animation: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }
}
</style>