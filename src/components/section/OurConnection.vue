<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { vReveal } from '@/directives/reveal'

interface Connection {
  id: number
  name: string
  category: string
  logo: string
}

// Semua id dibuat unik (sebelumnya id 14 dipakai dua kali: Madura United & Persela)
const connections: Connection[] = [
  // Federasi / Kompetisi
  { id: 1, name: 'PSSI', category: 'Federasi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/1%20PSSI%20-%20Football%20Association%20of%20Indonesia.jpeg?updatedAt=1795893818789' },
  { id: 2, name: 'iLeague', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/2%20iLeague.png?updatedAt=1795690197085' },
  { id: 3, name: 'BRI Super League', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/liga%201.png?updatedAt=1795773472739' },
  { id: 4, name: 'Pegadaian Championship', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/liga%202.png?updatedAt=1795773473121' },
  { id: 5, name: 'PNM Liga Nusantara', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/PNM_Liga_Nusantara_Logo.png' },
  { id: 6, name: 'Piala Presiden Liga 4', category: 'Kompetisi', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/IMG_5317.PNG?updatedAt=1795688884726' },

  // Komunitas
  { id: 7, name: 'Sport Photographer Jemberan', category: 'Komunitas', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/3%20FGS.jpg?updatedAt=1795690969379' },

  // Camera Brands
  { id: 8, name: 'Nikon', category: 'Camera Brand', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Last4.png?updatedAt=1795690257231' },
  { id: 9, name: 'Canon', category: 'Camera Brand', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Last2.png?updatedAt=1795690248261' },
  { id: 10, name: 'Sony', category: 'Camera Brand', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Last3.png?updatedAt=1795690252478' },
  { id: 11, name: 'Sigma', category: 'Camera Brand', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Last1.png?updatedAt=1795690244042' },

  // Tim / Klub
  { id: 12, name: 'PERSEBAYA', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/4.png?updatedAt=1795690210890' },
  { id: 13, name: 'PERSIJA', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/5.png?updatedAt=1795690215584' },
  { id: 14, name: 'MADURA UNITED', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/6.png?updatedAt=1795690220579' },
  { id: 15, name: 'PERSELA', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/9.png?updatedAt=1795690234804' },
  { id: 16, name: 'DELTRAS FC', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/8.png?updatedAt=1795690230360' },
  { id: 17, name: 'PSBS BIAK', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/7.png?updatedAt=1795690225198' },
  { id: 18, name: 'PERSID', category: 'Tim Sepakbola', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/10.jpeg?updatedAt=1795690192586' },
  { id: 19, name: 'JEMBER PADEL CLUB', category: 'Klub Padel', logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/JPC.png?updatedAt=1795690239410' },
]

// Mengambil logo sesuai urutan nama yang ditulis
const pick = (names: string[]): Connection[] =>
  names
    .map((name) => connections.find((item) => item.name === name))
    .filter((item): item is Connection => Boolean(item))

// Baris atas: jalan ke kiri | Baris bawah: jalan ke kanan
const rows: Connection[][] = [
  pick([
    'PSSI',
    'iLeague',
    'BRI Super League',
    'Pegadaian Championship',
    'PNM Liga Nusantara',
    'Piala Presiden Liga 4',
    'Sport Photographer Jemberan',
    'Nikon',
    'Canon',
    'Sony',
    'Sigma',
  ]),
  pick([
    'PERSEBAYA',
    'PERSIJA',
    'MADURA UNITED',
    'PERSELA',
    'DELTRAS FC',
    'PSBS BIAK',
    'PERSID',
    'JEMBER PADEL CLUB',
  ]),
]

// 3 salinan supaya loop tetap penuh di layar lebar
const copies = [0, 1, 2]

const failedLogos = ref<number[]>([])

const handleLogoError = (id: number): void => {
  if (!failedLogos.value.includes(id)) {
    failedLogos.value.push(id)
  }
}

/* ------------------------------------------------------------------ *
 * Marquee yang bisa digeser
 * - Jalan sendiri (kecepatan px/detik per baris)
 * - Bisa di-drag (mouse) / di-swipe (HP) / digeser trackpad horizontal
 * - Setelah dilepas ada momentum, lalu lanjut jalan sendiri
 * - Di desktop berhenti saat kursor di atas baris
 * ------------------------------------------------------------------ */

// Kecepatan jalan otomatis (px per detik). Makin besar makin cepat.
const SPEEDS = [45, 42]

// Seberapa cepat momentum geser mereda (makin besar makin cepat berhenti)
const FRICTION = 3.2

interface RowState {
  x: number // posisi translateX saat ini
  w: number // lebar satu set logo (satu putaran)
  dir: 1 | -1 // -1 = ke kiri, 1 = ke kanan
  speed: number
  vel: number // kecepatan momentum (px/detik)
  dragging: boolean
  hovered: boolean
  lastX: number
  lastT: number
}

const states: RowState[] = rows.map((_, i) => ({
  x: 0,
  w: 0,
  dir: i % 2 === 0 ? -1 : 1,
  speed: SPEEDS[i] ?? 40,
  vel: 0,
  dragging: false,
  hovered: false,
  lastX: 0,
  lastT: 0,
}))

const trackEls: (HTMLElement | null)[] = []
const groupEls: (HTMLElement | null)[] = []

const setTrack = (
  i: number,
  el: Element | ComponentPublicInstance | null
): void => {
  trackEls[i] = el instanceof HTMLElement ? el : null
}

const setGroup = (
  i: number,
  el: Element | ComponentPublicInstance | null
): void => {
  groupEls[i] = el instanceof HTMLElement ? el : null
}

const sectionRef = ref<HTMLElement | null>(null)
const draggingRow = ref<number | null>(null)

let reduced = false
let visible = true
let rafId: number | undefined
let lastFrame = 0
let sectionObserver: IntersectionObserver | undefined
let resizeObserver: ResizeObserver | undefined

// Jaga posisi tetap di rentang [-w, 0) supaya loop tak terputus
const wrap = (st: RowState): void => {
  if (!st.w) return
  st.x = (((st.x % st.w) + st.w) % st.w) - st.w
}

const apply = (i: number): void => {
  const el = trackEls[i]
  const st = states[i]
  if (el && st) el.style.transform = `translate3d(${st.x}px, 0, 0)`
}

const tick = (now: number): void => {
  const dt = Math.min((now - lastFrame) / 1000, 0.05)
  lastFrame = now

  if (visible) {
    states.forEach((st, i) => {
      if (!st.w) return

      if (!st.dragging) {
        // Momentum sisa geseran
        if (st.vel !== 0) {
          st.x += st.vel * dt
          st.vel *= Math.exp(-dt * FRICTION)
          if (Math.abs(st.vel) < 4) st.vel = 0
        }

        // Jalan otomatis (berhenti saat kursor di atas baris)
        if (!st.hovered) st.x += st.dir * st.speed * dt
      }

      wrap(st)
      apply(i)
    })
  }

  rafId = requestAnimationFrame(tick)
}

const onPointerDown = (e: PointerEvent, i: number): void => {
  if (reduced) return
  if (e.pointerType === 'mouse' && e.button !== 0) return

  const st = states[i]
  if (!st) return

  st.dragging = true
  st.vel = 0
  st.lastX = e.clientX
  st.lastT = performance.now()
  draggingRow.value = i
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

const onPointerMove = (e: PointerEvent, i: number): void => {
  const st = states[i]
  if (!st || !st.dragging) return

  const now = performance.now()
  const dx = e.clientX - st.lastX
  const dt = (now - st.lastT) / 1000

  st.x += dx
  if (dt > 0) {
    // Haluskan kecepatan supaya lemparan terasa natural
    st.vel = st.vel * 0.6 + (dx / dt) * 0.4
  }

  st.lastX = e.clientX
  st.lastT = now

  wrap(st)
  apply(i)
}

const endDrag = (e: PointerEvent, i: number): void => {
  const st = states[i]
  if (!st || !st.dragging) return

  st.dragging = false
  draggingRow.value = null

  // Kalau jari/kursor sempat diam sebelum dilepas, tidak ada momentum
  if (performance.now() - st.lastT > 80) st.vel = 0
  st.vel = Math.max(-2500, Math.min(2500, st.vel))

  const target = e.currentTarget as HTMLElement
  if (target.hasPointerCapture(e.pointerId)) {
    target.releasePointerCapture(e.pointerId)
  }
}

// Hover hanya untuk mouse. Di layar sentuh, "hover" nyangkut setelah tap
// dan akan menghentikan marquee selamanya.
const onPointerEnter = (e: PointerEvent, i: number): void => {
  const st = states[i]
  if (st && e.pointerType === 'mouse') st.hovered = true
}

const onPointerLeave = (e: PointerEvent, i: number): void => {
  const st = states[i]
  if (st && e.pointerType === 'mouse') st.hovered = false
}

// Trackpad / mouse dengan scroll horizontal
const onWheel = (e: WheelEvent, i: number): void => {
  if (reduced) return
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return // biarkan scroll vertikal

  const st = states[i]
  if (!st) return

  e.preventDefault()
  st.x -= e.deltaX
  wrap(st)
  apply(i)
}

const measure = (): void => {
  states.forEach((st, i) => {
    const group = groupEls[i]
    if (group) st.w = group.offsetWidth
  })
}

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return

  measure()

  resizeObserver = new ResizeObserver(measure)
  groupEls.forEach((el) => el && resizeObserver?.observe(el))

  // Hemat tenaga: tidak menganimasikan saat section di luar layar
  if (sectionRef.value) {
    sectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1]?.isIntersecting ?? true
      },
      { rootMargin: '200px 0px' }
    )
    sectionObserver.observe(sectionRef.value)
  }

  lastFrame = performance.now()
  rafId = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  sectionObserver?.disconnect()
  resizeObserver?.disconnect()
})
</script>

<template>
  <section
    id="connection-section"
    ref="sectionRef"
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
      <div v-reveal class="container mx-auto mb-10 px-4 text-center md:px-6">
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

        <p
          class="mt-6 inline-flex items-center gap-3 font-['Oswald'] text-[11px] uppercase tracking-[0.3em] text-gray-400"
        >
          <svg
            class="h-3.5 w-3.5"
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
          Geser untuk melihat
          <svg
            class="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </p>
      </div>

      <!-- Marquee: jalan sendiri, bisa digeser -->
      <div class="space-y-4 md:space-y-6">
        <div
          v-for="(row, rowIndex) in rows"
          :key="rowIndex"
          class="marquee"
          :class="{ 'is-dragging': draggingRow === rowIndex }"
          @pointerdown="onPointerDown($event, rowIndex)"
          @pointermove="onPointerMove($event, rowIndex)"
          @pointerup="endDrag($event, rowIndex)"
          @pointercancel="endDrag($event, rowIndex)"
          @pointerenter="onPointerEnter($event, rowIndex)"
          @pointerleave="onPointerLeave($event, rowIndex)"
          @wheel="onWheel($event, rowIndex)"
        >
          <div :ref="(el) => setTrack(rowIndex, el)" class="marquee-track">
            <div
              v-for="copy in copies"
              :key="copy"
              :ref="
                (el) => {
                  if (copy === 0) setGroup(rowIndex, el)
                }
              "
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
                  class="pointer-events-none h-full w-full select-none object-contain"
                  @error="handleLogoError(item.id)"
                />
                <span
                  v-else
                  class="select-none text-center font-['Oswald'] text-sm font-semibold uppercase text-neutral-700"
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
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  /* Geser horizontal ditangani JS, scroll vertikal halaman tetap jalan di HP */
  touch-action: pan-y;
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

.marquee.is-dragging {
  cursor: grabbing;
}

.marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.marquee-group {
  display: flex;
  flex-shrink: 0;
}

/* Kartu logo */
.logo-tile {
  transition:
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.4s ease,
    border-color 0.4s ease;
}

.marquee:not(.is-dragging) .logo-tile:hover {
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
    cursor: default;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .marquee-track {
    width: auto;
    transform: none !important;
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