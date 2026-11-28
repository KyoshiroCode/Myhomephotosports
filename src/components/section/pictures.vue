<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { vReveal } from '@/directives/reveal'
import { galleryItems } from '@/data/pictures'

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
  | 'Padel'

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
  { label: 'Padel', value: 'Padel' },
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

/* ---------- Layout Pinterest (mobile) ----------
   Di mobile galeri jadi 2 kolom masonry dengan tinggi kartu bervariasi.
   Rasio dipilih berurutan supaya tinggi kartu selalu stabil (foto di-crop
   object-cover), jadi layout tidak loncat saat gambar lazy-load.
   Kartu bertanda `row-span-2` selalu dibuat paling tinggi.
   Di layar sm ke atas rasio ini dilepas (sm:aspect-auto) dan grid desktop
   dipakai seperti semula. */
const mobileRatios = [
  'aspect-[3/4]',
  'aspect-square',
  'aspect-[4/5]',
  'aspect-[5/6]',
  'aspect-[2/3]',
  'aspect-square',
]

const mobileRatio = (item: { size: string }, index: number): string =>
  item.size ? 'aspect-[2/3]' : mobileRatios[index % mobileRatios.length]!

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

      <!-- Grid
           Mobile : masonry 2 kolom ala Pinterest (CSS columns)
           sm+    : grid seperti sebelumnya -->
      <TransitionGroup
        name="gallery"
        tag="div"
        class="block columns-2 gap-3 sm:columns-auto sm:grid sm:auto-rows-[250px] sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
      >
        <div
          v-for="(item, index) in filteredGallery"
          :key="item.id"
          v-reveal
          :class="[
            'gallery-item group relative mb-3 cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border border-black/10 bg-gray-100 sm:mb-0 sm:aspect-auto',
            mobileRatio(item, index),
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
            class="pointer-events-none absolute right-3 top-2 font-['Oswald'] text-3xl font-extrabold text-white/30 transition-colors duration-500 group-hover:text-white/60 sm:right-4 sm:top-3 sm:text-5xl"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <!-- Overlay -->
          <div
            class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3 opacity-90 transition-opacity duration-500 group-hover:opacity-100 sm:p-6"
          >
            <span
              class="font-['Oswald'] text-[10px] uppercase tracking-[0.15em] text-gray-300 sm:text-xs sm:tracking-[0.2em]"
            >
              {{ item.location }}
            </span>

            <h3
              class="mt-1 font-['Oswald'] text-[15px] font-bold uppercase italic leading-tight tracking-wide text-white sm:mt-2 sm:text-2xl sm:leading-normal"
            >
              {{ item.title }}
            </h3>

            <div class="mt-2 flex items-center justify-between sm:mt-3">
              <span
                class="font-['Oswald'] text-[10px] uppercase tracking-[0.15em] text-white sm:text-xs sm:tracking-[0.2em]"
              >
                View Photo
              </span>

              <span
                class="flex h-7 w-7 items-center justify-center rounded-full border border-white/50 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-black sm:h-9 sm:w-9"
              >
                <svg
                  class="h-3.5 w-3.5 sm:h-4 sm:w-4"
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