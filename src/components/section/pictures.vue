<script setup lang="ts">
import {
  ref,
  computed,
  watch,
  nextTick,
  onMounted,
  onBeforeUnmount,
} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { vReveal } from '@/directives/reveal'
import { galleryItems } from '@/data/pictures'

const route = useRoute()
const router = useRouter()

const goToHome = (): void => {
  router.push('/')
}

const scrollToTop = (): void => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

/* Logo watermark di pojok kiri bawah tiap foto */
const LOGO_URL =
  'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/White%20Horizontal.png?updatedAt=1795775450819'

/* ---------- Tipe & kategori ---------- */
type Category =
  | 'all'
  | 'LIGA 1'
  | 'LIGA 2'
  | 'LIGA 3'
  | 'LIGA 4'
  | 'Kompetisi Kelompok Umur'
  | 'Minisoccer'
  | 'Futsal'
  | 'Padel'

/* width & height OPSIONAL di data. Kalau diisi, layout langsung akurat tanpa
   perlu mengukur gambar. Kalau tidak, rasio diukur otomatis dari file gambar. */
type PhotoItem = (typeof galleryItems)[number] & {
  width?: number
  height?: number
  /* Opsional: titik fokus crop, mis. 'center 30%' atau '20% center'.
     Berguna kalau subjek foto 16:9 nggak persis di tengah. */
  focus?: string
}

const photos = galleryItems as PhotoItem[]

const activeCategory = ref<Category>('all')
const selectedIndex = ref<number | null>(null)

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Liga 1', value: 'LIGA 1' },
  { label: 'Liga 2', value: 'LIGA 2' },
  { label: 'Liga 3', value: 'LIGA 3' },
  { label: 'Liga 4', value: 'LIGA 4' },
  { label: 'Kompetisi Lokal', value: 'Kompetisi Kelompok Umur' },
  { label: 'Minisoccer', value: 'Minisoccer' },
  { label: 'Futsal', value: 'Futsal' },
  { label: 'Padel', value: 'Padel' },
]

const countFor = (value: Category): number =>
  value === 'all'
    ? photos.length
    : photos.filter((p) => p.category === value).length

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

const setCategory = (category: Category, e?: Event): void => {
  router.replace({
    query: category === 'all' ? {} : { category },
  })

  // Di mobile chip bisa di-scroll horizontal: bawa chip aktif ke tengah.
  const el = e?.currentTarget as HTMLElement | null | undefined
  el?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
}

const filteredGallery = computed(() =>
  activeCategory.value === 'all'
    ? photos
    : photos.filter((item) => item.category === activeCategory.value)
)

/* ---------- Masonry (Pinterest) ----------
   1. Rasio asli tiap foto diukur sekali lalu di-cache.
   2. Foto dibagi ke N kolom: selalu masuk ke kolom yang paling pendek,
      jadi tinggi kolom hampir rata dan tidak ada ruang kosong.
   3. Tiap kartu memakai aspect-ratio aslinya, jadi tinggi sudah pasti
      sebelum gambar selesai dimuat (tidak ada layout loncat). */
const ratios = ref<Record<number, number>>({})
const ready = ref(false)
let loadToken = 0

const MIN_RATIO = 0.55 // paling tinggi (portrait ekstrem dipotong sedikit)
const MAX_RATIO = 1.9 // paling lebar (panorama dipotong sedikit)
const FALLBACK_RATIO = 0.8

const clamp = (n: number): number => Math.min(MAX_RATIO, Math.max(MIN_RATIO, n))

/* Variasi ala Pinterest.
   Foto yang sudah portrait / kotak tetap memakai rasio aslinya.
   Foto landscape (16:9, 3:2, dst) diberi bentuk kartu yang berselang-seling
   (tinggi, kotak, lebar) dan di-crop dengan object-cover. Foto aslinya tetap
   utuh dan ditampilkan penuh di lightbox.
   Ubah angka di VARIANTS untuk mengatur "irama" galeri:
   makin kecil = makin tinggi, 1 = kotak, 1.78 = 16:9 penuh. */
const LANDSCAPE_MIN = 1.45
const VARIANTS = [0.8, 1.78, 1, 0.72, 1.33, 0.9, 1.78, 0.75, 1.15, 0.85, 1]

const cardRatios = computed<Record<number, number>>(() => {
  const map: Record<number, number> = {}
  let n = 0

  filteredGallery.value.forEach((item) => {
    const natural = clamp(ratios.value[item.id] ?? FALLBACK_RATIO)

    if (natural >= LANDSCAPE_MIN) {
      map[item.id] = VARIANTS[n % VARIANTS.length]!
      n++
    } else {
      map[item.id] = natural
    }
  })

  return map
})

const displayRatio = (item: PhotoItem): number =>
  cardRatios.value[item.id] ?? FALLBACK_RATIO

const measure = (item: PhotoItem): Promise<void> =>
  new Promise((resolve) => {
    if (ratios.value[item.id]) return resolve()

    if (item.width && item.height) {
      ratios.value[item.id] = item.width / item.height
      return resolve()
    }

    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      ratios.value[item.id] = img.naturalWidth / img.naturalHeight || 1
      resolve()
    }
    img.onerror = () => {
      ratios.value[item.id] = 1
      resolve()
    }
    img.src = item.image
  })

watch(
  filteredGallery,
  async (list) => {
    const token = ++loadToken

    if (list.every((item) => ratios.value[item.id])) {
      ready.value = true
      return
    }

    ready.value = false

    // Tunggu semua rasio, tapi jangan menahan halaman lebih dari 4 detik.
    await Promise.race([
      Promise.all(list.map(measure)),
      new Promise<void>((r) => setTimeout(r, 4000)),
    ])

    if (token === loadToken) ready.value = true
  },
  { immediate: true }
)

/* Jumlah kolom mengikuti lebar layar */
const colCount = ref(2)

const updateCols = (): void => {
  const w = window.innerWidth
  colCount.value = w >= 1536 ? 4 : w >= 768 ? 3 : 2
}

interface Placed {
  item: PhotoItem
  index: number
}

const columns = computed<Placed[][]>(() => {
  const n = colCount.value
  const cols: Placed[][] = Array.from({ length: n }, () => [])
  const heights: number[] = new Array(n).fill(0)

  filteredGallery.value.forEach((item, index) => {
    let target = 0
    for (let i = 1; i < n; i++) {
      if (heights[i]! < heights[target]! - 0.0001) target = i
    }
    cols[target]!.push({ item, index })
    heights[target]! += 1 / displayRatio(item)
  })

  return cols
})

/* Skeleton saat rasio gambar masih diukur */
const skeletonPattern = [1.25, 0.8, 1.1, 0.7, 1.4, 0.9, 1.0, 0.75]
const skeletonColumns = computed(() =>
  Array.from({ length: colCount.value }, (_, c) =>
    [0, 1, 2].map((r) => skeletonPattern[(c * 3 + r) % skeletonPattern.length]!)
  )
)

/* ---------- Tombol melayang (Home & Ke atas) ---------- */
const showFloating = ref(false)

const onScroll = (): void => {
  showFloating.value = window.scrollY > 480
}

/* ---------- Lightbox ---------- */
const closeBtn = ref<HTMLButtonElement | null>(null)
const imgLoaded = ref(false)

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

/* Swipe kiri/kanan di mobile */
let touchX = 0
let touchY = 0

const onTouchStart = (e: TouchEvent): void => {
  const t = e.touches[0]
  if (!t) return
  touchX = t.clientX
  touchY = t.clientY
}

const onTouchEnd = (e: TouchEvent): void => {
  const t = e.changedTouches[0]
  if (!t) return
  const dx = t.clientX - touchX
  const dy = t.clientY - touchY
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return
  if (dx < 0) showNext()
  else showPrev()
}

/* ---------- Aksi foto: bagikan, salin link, unduh ---------- */
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

const showToast = (message: string): void => {
  toast.value = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2200)
}

/* Link yang dibagikan membuka galeri langsung di foto ini (?photo=ID),
   dengan kategori yang sedang aktif. */
const photoUrl = (item: PhotoItem): string => {
  const query: Record<string, string> = { photo: String(item.id) }
  if (activeCategory.value !== 'all') query.category = activeCategory.value

  return new URL(
    router.resolve({ path: route.path, query }).href,
    window.location.href
  ).href
}

const copyLink = async (): Promise<void> => {
  const item = selectedImage.value
  if (!item) return

  try {
    await navigator.clipboard.writeText(photoUrl(item))
    showToast('Link disalin')
  } catch {
    showToast('Gagal menyalin link')
  }
}

const sharePhoto = async (): Promise<void> => {
  const item = selectedImage.value
  if (!item) return

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ url: photoUrl(item) })
      return
    } catch (err) {
      // Pengguna menutup menu share: tidak perlu apa-apa.
      if ((err as DOMException).name === 'AbortError') return
    }
  }

  // Browser tanpa menu share (kebanyakan desktop): salin link saja.
  await copyLink()
}

/* Kunci scroll halaman + preload foto sebelah + fokus ke tombol tutup */
watch(selectedImage, (img) => {
  document.body.style.overflow = img ? 'hidden' : ''
  if (img) nextTick(() => closeBtn.value?.focus())
})

watch(selectedIndex, (i) => {
  imgLoaded.value = false
  if (i === null) return
  const total = filteredGallery.value.length
  ;[(i + 1) % total, (i - 1 + total) % total].forEach((n) => {
    const next = filteredGallery.value[n]
    if (next) new Image().src = next.image
  })
})

onMounted(() => {
  updateCols()
  onScroll()

  // Link yang dibagikan (?photo=ID) langsung membuka foto tersebut.
  const pid = Number(route.query.photo)
  if (pid) {
    const idx = filteredGallery.value.findIndex((p) => p.id === pid)
    if (idx >= 0) selectedIndex.value = idx
  }

  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', updateCols, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', updateCols)
  window.removeEventListener('scroll', onScroll)
  clearTimeout(toastTimer)
  document.body.style.overflow = ''
})
</script>

<template>
  <section
    id="gallery"
    class="relative overflow-hidden bg-white pb-28 pt-28 text-black md:pb-28 md:pt-32"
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

    <div class="container relative mx-auto px-3 sm:px-4 md:px-6">
      <!-- Header -->
      <div v-reveal class="mb-8 text-center md:mb-12">
        <button
          type="button"
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-2.5 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-black hover:text-white md:mb-8 md:px-5"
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
            class="font-['Oswald'] text-xs uppercase tracking-[0.35em] text-gray-500 md:text-sm"
          >
            Our Photography
          </span>

          <h2
            class="mt-3 font-['Oswald'] text-4xl font-extrabold uppercase italic tracking-tight sm:text-5xl md:text-6xl"
          >
            Our Gallery
          </h2>

          <div class="mx-auto mt-4 flex items-center justify-center gap-2 md:mt-5">
            <span class="h-1 w-10 bg-black"></span>
            <span class="h-1 w-10 bg-gray-300"></span>
          </div>

          <p
            class="mx-auto mt-4 max-w-xl px-2 font-['Oswald'] text-sm text-gray-600 md:mt-5 md:text-base"
          >
            Setiap momen memiliki cerita. Lihat berbagai hasil dokumentasi
            olahraga yang telah kami abadikan.
          </p>
        </div>
      </div>

      <!-- Filter: satu baris yang bisa digeser di mobile, wrap di desktop -->
      <div v-reveal class="-mx-3 sm:mx-0">
        <div
          class="no-scrollbar flex snap-x gap-2 overflow-x-auto px-3 pb-2 sm:flex-wrap sm:justify-center sm:gap-2.5 sm:overflow-visible sm:px-0"
          role="group"
          aria-label="Filter kategori foto"
        >
          <button
            v-for="category in categories"
            :key="category.value"
            type="button"
            :aria-pressed="activeCategory === category.value"
            :class="[
              'inline-flex shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-[Oswald] text-xs uppercase tracking-[0.15em] transition-all duration-300 sm:px-5 sm:tracking-[0.2em]',
              activeCategory === category.value
                ? 'border-black bg-black text-white'
                : 'border-black/15 bg-white text-gray-600 hover:border-black hover:text-black',
              countFor(category.value) === 0 ? 'opacity-50' : '',
            ]"
            @click="setCategory(category.value, $event)"
          >
            {{ category.label }}
            <span
              :class="[
                'text-[10px] tracking-normal',
                activeCategory === category.value
                  ? 'text-white/60'
                  : 'text-gray-400',
              ]"
            >
              {{ countFor(category.value) }}
            </span>
          </button>
        </div>
      </div>

      <p
        class="mb-6 mt-3 text-center font-['Oswald'] text-xs uppercase tracking-[0.25em] text-gray-500 md:mb-10"
        aria-live="polite"
      >
        {{ String(filteredGallery.length).padStart(2, '0') }} Photos
      </p>

      <!-- Skeleton (selama rasio foto diukur) -->
      <div
        v-if="!ready && filteredGallery.length > 0"
        class="flex items-start gap-2.5 sm:gap-4"
        aria-hidden="true"
      >
        <div
          v-for="(col, ci) in skeletonColumns"
          :key="ci"
          class="flex min-w-0 flex-1 flex-col gap-2.5 sm:gap-4"
        >
          <div
            v-for="(r, ri) in col"
            :key="ri"
            class="skeleton rounded-xl sm:rounded-2xl"
            :style="{ aspectRatio: String(1 / r) }"
          ></div>
        </div>
      </div>

      <!-- Masonry -->
      <div
        v-else-if="filteredGallery.length > 0"
        :key="activeCategory"
        class="flex items-start gap-2.5 sm:gap-4"
      >
        <div
          v-for="(col, ci) in columns"
          :key="ci"
          class="flex min-w-0 flex-1 flex-col gap-2.5 sm:gap-4"
        >
          <button
            v-for="{ item, index } in col"
            :key="item.id"
            type="button"
            class="photo-card group relative block w-full overflow-hidden rounded-xl border border-black/10 bg-gray-100 text-left sm:rounded-2xl"
            :style="{
              aspectRatio: String(displayRatio(item)),
              animationDelay: `${(index % 8) * 60}ms`,
            }"
            :aria-label="`Buka foto ${item.title}`"
            @click="openLightbox(index)"
          >
            <img
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              decoding="async"
              class="photo-image h-full w-full object-cover"
              :style="item.focus ? { objectPosition: item.focus } : undefined"
            />

            <!-- Logo watermark (tanpa teks) -->
            <div
              class="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/50 to-transparent px-2.5 pb-2.5 pt-10 sm:px-4 sm:pb-4 sm:pt-14"
            >
              <img
                :src="LOGO_URL"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable="false"
                class="w-14 select-none opacity-90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] sm:w-24 md:w-28"
              />
            </div>
          </button>
        </div>
      </div>

      <!-- Empty state -->
      <div
        v-else
        class="py-20 text-center font-['Oswald'] uppercase tracking-[0.2em] text-gray-400"
      >
        <p>Belum ada foto di kategori ini.</p>
        <button
          type="button"
          class="mt-5 rounded-full border border-black/20 px-5 py-2 text-xs tracking-[0.2em] text-black transition-colors hover:bg-black hover:text-white"
          @click="setCategory('all')"
        >
          Lihat semua foto
        </button>
      </div>

      <!-- Bottom -->
      <div
        class="mt-14 flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-8 text-center md:mt-16 md:flex-row md:gap-4 md:text-left"
      >
        <p
          class="font-['Oswald'] text-xs uppercase tracking-widest text-gray-500 md:text-sm"
        >
          MyHome Photosports — Professional Sports Photography
        </p>

        <p
          class="font-['Oswald'] text-xs font-bold uppercase tracking-widest text-black md:text-sm"
        >
          Every Picture Tells A Story.
        </p>
      </div>
    </div>

    <!-- Tombol melayang: Home (kiri) & ke atas (kanan) -->
    <Transition name="float">
      <div
        v-if="showFloating && !selectedImage"
        class="pointer-events-none fixed inset-x-4 bottom-4 z-40 flex items-center justify-between pb-[env(safe-area-inset-bottom)] md:inset-x-8 md:bottom-8"
      >
        <button
          type="button"
          class="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-black px-4 py-3 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-white shadow-lg shadow-black/30 transition-transform duration-300 active:scale-95"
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
              d="M3 10.5L12 3l9 7.5M5 9.5V20h5v-5h4v5h5V9.5"
            />
          </svg>
          Home
        </button>

        <button
          type="button"
          aria-label="Kembali ke atas"
          class="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-black shadow-lg shadow-black/20 transition-transform duration-300 active:scale-95"
          @click="scrollToTop"
        >
          <svg
            class="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      </div>
    </Transition>

    <!-- Lightbox -->
    <Transition name="lightbox">
      <div
        v-if="selectedImage"
        class="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="selectedImage.title"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <!-- Top bar -->
        <div
          class="flex items-center justify-end px-4 pb-2 pt-[max(1rem,env(safe-area-inset-top))] md:px-8 md:pt-6"
        >
          <button
            ref="closeBtn"
            type="button"
            aria-label="Tutup preview"
            class="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            @click="closeLightbox"
          >
            <svg
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Stage: klik area kosong untuk menutup -->
        <div
          class="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-20"
          @click.self="closeLightbox"
        >
          <button
            v-if="filteredGallery.length > 1"
            type="button"
            aria-label="Foto sebelumnya"
            class="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur transition-colors duration-300 hover:bg-white hover:text-black md:left-6"
            @click="showPrev"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <!-- Spinner -->
          <span
            v-if="!imgLoaded"
            class="absolute h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white"
            aria-hidden="true"
          ></span>

          <img
            :key="selectedImage.id"
            :src="selectedImage.image"
            :alt="selectedImage.title"
            :class="[
              'lightbox-img max-h-full max-w-full rounded-lg object-contain shadow-2xl transition-opacity duration-300 md:rounded-xl',
              imgLoaded ? 'opacity-100' : 'opacity-0',
            ]"
            @load="imgLoaded = true"
          />

          <button
            v-if="filteredGallery.length > 1"
            type="button"
            aria-label="Foto berikutnya"
            class="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur transition-colors duration-300 hover:bg-white hover:text-black md:right-6"
            @click="showNext"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <!-- Aksi foto -->
        <div
          class="relative flex flex-col items-center gap-4 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 md:pb-8"
        >
          <!-- Toast -->
          <div
            class="pointer-events-none absolute inset-x-0 -top-10 flex justify-center"
            aria-live="polite"
          >
            <Transition name="float">
              <p
                v-if="toast"
                class="rounded-full bg-white px-4 py-2 font-['Oswald'] text-xs uppercase tracking-[0.15em] text-black shadow-lg"
              >
                {{ toast }}
              </p>
            </Transition>
          </div>

          <!-- Logo + credit -->
          <div class="flex flex-col items-center gap-2">
            <img
              :src="LOGO_URL"
              alt="MyHome Photosports"
              draggable="false"
              class="w-28 select-none md:w-32"
            />
            <p
              class="font-['Oswald'] text-[11px] uppercase tracking-[0.25em] text-gray-400 md:text-xs"
            >
              Photo by MyHome Photosports
            </p>
          </div>

          <div class="flex items-center justify-center gap-2 md:gap-3">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-full border border-white/30 px-3.5 py-2.5 font-['Oswald'] text-xs uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95 md:px-5"
            @click="sharePhoto"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v13" />
            </svg>
            Bagikan
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-full border border-white/30 px-3.5 py-2.5 font-['Oswald'] text-xs uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95 md:px-5"
            @click="copyLink"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 13a5 5 0 007.07 0l3-3a5 5 0 00-7.07-7.07l-1.5 1.5M14 11a5 5 0 00-7.07 0l-3 3a5 5 0 007.07 7.07l1.5-1.5" />
            </svg>
            Salin link
          </button>
        </div>
        </div>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
/* Scroll reveal (header & filter) */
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

/* Sembunyikan scrollbar chip filter */
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Kartu foto */
.photo-card {
  isolation: isolate;
  cursor: zoom-in;
  opacity: 0;
  animation: photo-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  transition:
    box-shadow 0.5s ease,
    border-color 0.5s ease;
  -webkit-tap-highlight-color: transparent;
}

.photo-card:focus-visible {
  outline: 2px solid #000;
  outline-offset: 3px;
}

.photo-image {
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Efek hover hanya untuk perangkat dengan mouse */
@media (hover: hover) {
  .photo-card:hover {
    border-color: rgb(0 0 0 / 30%);
    box-shadow: 0 20px 40px rgb(0 0 0 / 18%);
  }

  .photo-card:hover .photo-image {
    transform: scale(1.06);
  }
}

/* Feedback saat disentuh di mobile */
.photo-card:active .photo-image {
  transform: scale(1.03);
}

@keyframes photo-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Skeleton */
.skeleton {
  background: linear-gradient(
    100deg,
    #f3f4f6 30%,
    #e5e7eb 50%,
    #f3f4f6 70%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s linear infinite;
}

@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}

/* Tombol melayang */
.float-enter-active,
.float-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.float-enter-from,
.float-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

/* Lightbox */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .photo-card,
  .photo-image,
  .skeleton,
  .float-enter-active,
  .float-leave-active,
  .lightbox-enter-active,
  .lightbox-leave-active {
    transition: none !important;
    animation: none !important;
    transform: none !important;
  }

  .reveal,
  .photo-card {
    opacity: 1;
  }
}
</style>