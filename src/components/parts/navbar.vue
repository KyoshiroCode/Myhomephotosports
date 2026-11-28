<script setup lang="ts">
import {
  ref,
  computed,
  watch,
  onMounted,
  onBeforeUnmount,
  nextTick,
} from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

interface NavItem {
  label: string
  href: string
}

// Urutan mengikuti urutan section di halaman Home
const navLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Tentang Kami', href: '#about-section' },
  { label: 'Layanan', href: '#services-section' },
  { label: 'Portofolio', href: '#portofolio-section' },
]

/* ---------- Dropdown Other Services ---------- */
interface OtherService {
  name: string
  offerings: string
  instagram: string
  link: string
  logo: string
  // 'dark' untuk logo putih, 'light' untuk logo berwarna/gelap
  stage: 'dark' | 'light'
}

const otherServices: OtherService[] = [
  {
    name: 'MyHome Picture',
    offerings: 'Wedding · Engagement · Graduation',
    instagram: '@myhome.picture',
    link: 'https://www.instagram.com/myhome.picture/',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Black.png?updatedAt=1795775448120',
    stage: 'light',
  },
  {
    name: 'BarBar PlayStation',
    offerings: 'PS3 · PS4 · PS5 · Nintendo Switch OLED',
    instagram: '@ps4jember',
    link: 'https://www.instagram.com/ps4jember/',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Logo%20Background%20Transparant.png',
    stage: 'light',
  },
  {
    name: 'Rodi Jaya Persewaan Alat Pesta',
    offerings: 'Tenda · Dekorasi · Sound System · Lighting',
    instagram: '@rodijayapap',
    link: 'https://www.instagram.com/rodijayapap/',
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Rodi%20Jaya%20Full.png',
    stage: 'light',
  },
]

// Tujuan "Lihat Semua": beri id="other-services" pada panel Other Services di
// ServicesSection. Kalau id itu belum ada, otomatis jatuh ke #services-section.
const OTHER_SERVICES_TARGET = '#other-services'

const NAVBAR_OFFSET = 80

// Navbar menyembunyikan diri saat scroll ke bawah & muncul lagi saat scroll ke atas.
// Mau navbar selalu tampil? Ubah jadi false.
const HIDE_ON_SCROLL = true

const isMenuOpen = ref(false)
const scrolled = ref(false)
const hidden = ref(false)
const progress = ref(0)
const activeHref = ref('/')

const isOtherOpen = ref(false) // dropdown desktop
const isMobileOtherOpen = ref(false) // accordion mobile

const isHome = computed(() => route.path === '/')
// Transparan hanya di paling atas halaman Home (di atas hero)
const isSolid = computed(
  () => scrolled.value || !isHome.value || isMenuOpen.value
)

const closeMenu = (): void => {
  isMenuOpen.value = false
}

// Kunci / buka scroll halaman (dipakai saat menu mobile terbuka)
const setScrollLock = (locked: boolean): void => {
  const value = locked ? 'hidden' : ''
  document.documentElement.style.overflow = value
  document.body.style.overflow = value
}

/* ---------- Dropdown behaviour ---------- */
const dropdownRef = ref<HTMLElement | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | undefined

const openOther = (): void => {
  clearTimeout(closeTimer)
  isOtherOpen.value = true
}

const scheduleCloseOther = (): void => {
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    isOtherOpen.value = false
  }, 160)
}

const onDocumentClick = (e: MouseEvent): void => {
  if (
    isOtherOpen.value &&
    dropdownRef.value &&
    !dropdownRef.value.contains(e.target as Node)
  ) {
    isOtherOpen.value = false
  }
}

/* ---------- Indikator garis yang meluncur antar link ---------- */
const linkEls = new Map<string, HTMLElement>()

const setLinkEl = (
  href: string,
  el: Element | ComponentPublicInstance | null
): void => {
  if (el instanceof HTMLElement) linkEls.set(href, el)
  else linkEls.delete(href)
}

const indicator = ref({ left: 0, width: 0, visible: false })

const moveIndicator = (href: string | null): void => {
  const target = href ? linkEls.get(href) : undefined

  if (!target) {
    indicator.value = { ...indicator.value, visible: false }
    return
  }

  indicator.value = {
    left: target.offsetLeft,
    width: target.offsetWidth,
    visible: true,
  }
}

const syncIndicator = (): void => moveIndicator(activeHref.value || null)

watch(activeHref, syncIndicator)

/* ---------- Scroll state + scroll spy ---------- */
let ticking = false
let lastY = 0

const updateScroll = (): void => {
  const y = window.scrollY
  scrolled.value = y > 24

  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(y / max, 1) : 0

  if (HIDE_ON_SCROLL) {
    const delta = y - lastY
    if (isMenuOpen.value || y < 120) hidden.value = false
    else if (delta > 6) hidden.value = true
    else if (delta < -6) hidden.value = false
  }
  lastY = y

  if (hidden.value) isOtherOpen.value = false

  if (isHome.value) {
    let current = '/'
    for (const link of navLinks) {
      if (!link.href.startsWith('#')) continue
      const el = document.querySelector(link.href)
      if (el && el.getBoundingClientRect().top <= NAVBAR_OFFSET + 120) {
        current = link.href
      }
    }
    activeHref.value = current
  } else {
    activeHref.value = ''
  }

  ticking = false
}

const onScroll = (): void => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(updateScroll)
}

const onResize = (): void => {
  onScroll()
  syncIndicator()
  // Kalau layar melebar ke desktop saat menu mobile terbuka, tutup menunya
  if (window.innerWidth >= 1024 && isMenuOpen.value) closeMenu()
}

const onKeydown = (e: KeyboardEvent): void => {
  if (e.key === 'Escape') {
    closeMenu()
    isOtherOpen.value = false
  }
}

onMounted(() => {
  lastY = window.scrollY
  updateScroll()
  nextTick(syncIndicator)
  // Font Oswald bisa mengubah lebar link setelah termuat
  document.fonts?.ready.then(syncIndicator)

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('click', onDocumentClick)
})

onBeforeUnmount(() => {
  clearTimeout(closeTimer)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('click', onDocumentClick)
  setScrollLock(false)
})

// Kunci scroll halaman saat menu mobile terbuka
watch(isMenuOpen, (open) => {
  setScrollLock(open)
  if (open) hidden.value = false
  else isMobileOtherOpen.value = false
})

// Tutup menu & hitung ulang state saat pindah halaman
watch(
  () => route.fullPath,
  async () => {
    closeMenu()
    isOtherOpen.value = false
    hidden.value = false
    await nextTick()
    updateScroll()
  }
)

/* ---------- Navigasi ---------- */
const scrollToSection = async (href: string): Promise<void> => {
  const wasMenuOpen = isMenuOpen.value

  closeMenu()
  isOtherOpen.value = false

  // Penting: buka kunci scroll SEKARANG, sebelum scrollTo dijalankan.
  // Kalau tidak, di HP scroll ke section (mis. "Hubungi Kami") bisa gagal
  // karena halaman masih terkunci oleh menu yang baru ditutup.
  if (wasMenuOpen) {
    setScrollLock(false)
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve, 60))
  }

  // Home
  if (href === '/') {
    if (!isHome.value) await router.push('/')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  // Halaman lain
  if (href.startsWith('/')) {
    await router.push(href)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  // Section di Home: kalau sedang di halaman lain, pindah dulu
  if (!isHome.value) {
    await router.push('/')
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve, 80))
  }

  const target =
    document.querySelector(href) ??
    (href === OTHER_SERVICES_TARGET
      ? document.querySelector('#services-section')
      : null)

  if (!target) {
    console.warn(`Target ${href} tidak ditemukan`)
    return
  }

  const top =
    target.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET

  window.scrollTo({ top, behavior: 'smooth' })
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <!--
      z-20 membuat navbar (termasuk tombol hamburger / X) SELALU di atas menu mobile (z-10).
      transform dipasang di nav (bukan header) supaya menu mobile yang fixed tidak terpengaruh.
    -->
    <nav class="nav-shell relative z-20" :class="{ 'is-hidden': hidden }">
      <!-- Gradien lembut di atas hero (lebih tinggi dari navbar -> tidak ada garis tepi) -->
      <div
        class="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/60 via-black/20 to-transparent transition-opacity duration-700"
        :class="isSolid ? 'opacity-0' : 'opacity-100'"
      ></div>

      <!-- Layer solid: memudar masuk saat scroll -->
      <div
        class="pointer-events-none absolute inset-0 border-b border-white/10 bg-black/80 shadow-lg shadow-black/20 backdrop-blur-xl transition-opacity duration-700"
        :class="isSolid ? 'opacity-100' : 'opacity-0'"
      ></div>

      <div
        class="nav-row relative mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10"
        :class="scrolled ? 'h-[72px] md:h-20' : 'h-20 md:h-28'"
      >
        <!-- Logo (diinvert jadi putih agar terbaca di background gelap).
             Ukuran logo: ubah class h-* di bawah ini. -->
        <a
          href="/"
          class="flex shrink-0 items-center"
          aria-label="MyHome Photosports - Home"
          @click.prevent="scrollToSection('/')"
        >
          <img
            src="https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/Black%20Horizontal.png"
            alt="MyHome Photosports"
            class="nav-logo w-auto object-contain brightness-0 invert"
            :class="scrolled ? 'h-10 md:h-20' : 'h-12 md:h-24'"
          />
        </a>

        <!-- Desktop navigation -->
        <div
          class="relative hidden items-center gap-9 lg:flex"
          @mouseleave="syncIndicator"
        >
          <a
            v-for="link in navLinks"
            :key="link.label"
            :ref="(el) => setLinkEl(link.href, el)"
            :href="link.href"
            class="nav-link"
            :class="{ 'is-active': activeHref === link.href }"
            @mouseenter="moveIndicator(link.href)"
            @click.prevent="scrollToSection(link.href)"
          >
            {{ link.label }}
          </a>

          <span
            class="nav-indicator"
            :style="{
              width: `${indicator.width}px`,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.visible ? 1 : 0,
            }"
          ></span>
        </div>

        <!-- Desktop: dropdown Other Services + CTA -->
        <div class="hidden items-center gap-3 lg:flex">
          <div
            ref="dropdownRef"
            class="relative"
            @mouseenter="openOther"
            @mouseleave="scheduleCloseOther"
          >
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
              :class="
                isOtherOpen
                  ? 'border-white bg-white/10'
                  : 'border-white/25'
              "
              aria-haspopup="true"
              :aria-expanded="isOtherOpen"
              @click="isOtherOpen = !isOtherOpen"
            >
              Other Services
              <svg
                class="h-3.5 w-3.5 transition-transform duration-300"
                :class="{ 'rotate-180': isOtherOpen }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            <Transition name="dropdown">
              <!-- pt-3 = jembatan hover antara tombol dan panel -->
              <div
                v-if="isOtherOpen"
                class="dropdown-panel absolute right-0 top-full z-50 w-[24rem] pt-3"
              >
                <div
                  class="overflow-hidden rounded-2xl border border-white/10 bg-black/90 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl"
                >
                  <a
                    v-for="unit in otherServices"
                    :key="unit.name"
                    :href="unit.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group flex items-center gap-4 rounded-xl p-3 transition-colors duration-300 hover:bg-white/10"
                  >
                    <span
                      class="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl p-2"
                      :class="
                        unit.stage === 'light' ? 'bg-white' : 'bg-neutral-800'
                      "
                    >
                      <img
                        :src="unit.logo"
                        :alt="`${unit.name} logo`"
                        loading="lazy"
                        class="h-full w-full object-contain"
                      />
                    </span>

                    <span class="min-w-0 flex-1">
                      <span
                        class="block truncate font-['Oswald'] text-sm font-bold uppercase tracking-wide text-white"
                      >
                        {{ unit.name }}
                      </span>
                      <span
                        class="mt-0.5 block truncate font-['Oswald'] text-[11px] uppercase tracking-[0.12em] text-gray-400"
                      >
                        {{ unit.offerings }}
                      </span>
                      <span
                        class="mt-1 block font-['Oswald'] text-[11px] tracking-[0.1em] text-gray-500 transition-colors duration-300 group-hover:text-white"
                      >
                        {{ unit.instagram }}
                      </span>
                    </span>

                    <svg
                      class="h-4 w-4 shrink-0 text-gray-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M7 17L17 7M9 7h8v8"
                      />
                    </svg>
                  </a>

                  <div class="mt-1 border-t border-white/10 p-1">
                    <a
                      :href="OTHER_SERVICES_TARGET"
                      class="flex items-center justify-between rounded-xl px-3 py-3 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-gray-300 transition-colors duration-300 hover:bg-white/10 hover:text-white"
                      @click.prevent="scrollToSection(OTHER_SERVICES_TARGET)"
                    >
                      Lihat Semua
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
                          d="M5 12h14m-7-7 7 7-7 7"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </Transition>
          </div>

          <a
            href="#contact-section"
            class="group inline-flex items-center gap-3 rounded-full border border-white bg-white px-6 py-2.5 font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-transparent hover:text-white"
            @click.prevent="scrollToSection('#contact-section')"
          >
            Hubungi Kami
            <svg
              class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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

        <!-- Mobile toggle (hamburger <-> X). Tetap terlihat saat menu terbuka. -->
        <button
          type="button"
          class="relative flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500 lg:hidden"
          :class="
            isMenuOpen
              ? 'border-white/40 bg-white/10'
              : 'border-transparent'
          "
          :aria-expanded="isMenuOpen"
          :aria-label="isMenuOpen ? 'Tutup menu' : 'Buka menu'"
          aria-controls="mobile-menu"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="burger" :class="{ 'is-open': isMenuOpen }">
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <!-- Scroll progress -->
      <div
        class="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-white/80 transition-opacity duration-500"
        :class="scrolled ? 'opacity-100' : 'opacity-0'"
        :style="{ transform: `scaleX(${progress})` }"
      ></div>
    </nav>

    <!-- Mobile menu: berada DI BAWAH nav (z-10) supaya tombol X tidak tertutup -->
    <Transition name="menu">
      <div
        v-if="isMenuOpen"
        id="mobile-menu"
        class="mobile-menu fixed inset-0 z-10 overflow-y-auto overscroll-contain bg-black pt-28 lg:hidden"
      >
        <!-- Grid accent -->
        <div
          class="pointer-events-none absolute inset-0 opacity-[0.05]"
          style="
            background-image: linear-gradient(#fff 1px, transparent 1px),
              linear-gradient(90deg, #fff 1px, transparent 1px);
            background-size: 64px 64px;
          "
        ></div>

        <!-- Glow -->
        <div
          class="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-white/10 blur-[100px]"
        ></div>

        <div class="relative mx-auto flex min-h-full max-w-7xl flex-col px-5 pb-10">
          <a
            v-for="(link, index) in navLinks"
            :key="link.label"
            :href="link.href"
            class="mobile-link"
            :class="{ 'is-active': activeHref === link.href }"
            :style="{ '--i': index }"
            @click.prevent="scrollToSection(link.href)"
          >
            <span>{{ link.label }}</span>
            <span class="font-['Oswald'] text-sm tracking-[0.2em] text-white/30">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
          </a>

          <!-- Other Services (accordion) -->
          <button
            type="button"
            class="mobile-link w-full text-left"
            :class="{ 'is-active': isMobileOtherOpen }"
            :style="{ '--i': navLinks.length }"
            :aria-expanded="isMobileOtherOpen"
            @click="isMobileOtherOpen = !isMobileOtherOpen"
          >
            <span>Other Services</span>
            <svg
              class="h-5 w-5 text-white/50 transition-transform duration-500"
              :class="{ 'rotate-180': isMobileOtherOpen }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.5"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          <!-- Accordion: tinggi dianimasikan lewat grid-template-rows -->
          <div class="accordion" :class="{ 'is-open': isMobileOtherOpen }">
            <div class="accordion-inner">
              <div class="border-b border-white/10 py-2">
                <a
                  v-for="unit in otherServices"
                  :key="unit.name"
                  :href="unit.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-4 rounded-xl p-3 transition-colors duration-300 active:bg-white/10"
                >
                  <span
                    class="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl p-2"
                    :class="unit.stage === 'light' ? 'bg-white' : 'bg-neutral-800'"
                  >
                    <img
                      :src="unit.logo"
                      :alt="`${unit.name} logo`"
                      loading="lazy"
                      class="h-full w-full object-contain"
                    />
                  </span>
                  <span class="min-w-0 flex-1">
                    <span
                      class="block truncate font-['Oswald'] text-base font-bold uppercase tracking-wide text-white"
                    >
                      {{ unit.name }}
                    </span>
                    <span
                      class="mt-0.5 block font-['Oswald'] text-xs tracking-[0.1em] text-gray-400"
                    >
                      {{ unit.instagram }}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <!-- CTA mobile: berdiri sendiri, TIDAK memakai class .mobile-link
               (itu yang sebelumnya menimpa bg, border, padding & warna teks) -->
          <a
            href="#contact-section"
            class="mobile-cta"
            :style="{ '--i': navLinks.length + 1 }"
            @click.prevent="scrollToSection('#contact-section')"
          >
            Hubungi Kami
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
                d="M5 12h14m-7-7 7 7-7 7"
              />
            </svg>
          </a>

          <p
            class="mobile-foot mt-auto pt-12 font-['Oswald'] text-xs uppercase tracking-[0.25em] text-gray-500"
          >
            MyHome Photosports — Capture The Moment.
          </p>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
/* Hide / show saat scroll */
.nav-shell {
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.nav-shell.is-hidden {
  transform: translateY(-100%);
}

/* Tinggi navbar & ukuran logo berubah halus */
.nav-row {
  transition: height 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.nav-logo {
  transition: height 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Desktop link */
.nav-link {
  position: relative;
  padding: 8px 2px;
  color: rgb(255 255 255 / 65%);
  font-family: 'Oswald', sans-serif;
  font-size: 13px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: color 0.4s ease;
}

.nav-link:hover,
.nav-link.is-active {
  color: #fff;
}

/* Garis yang meluncur mengikuti hover / link aktif */
.nav-indicator {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  background: #fff;
  pointer-events: none;
  transition:
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.3s ease;
}

/* Dropdown */
.dropdown-panel {
  transform-origin: top right;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
}

/* Burger -> X */
.burger {
  position: relative;
  display: block;
  width: 24px;
  height: 14px;
}

.burger span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: #fff;
  transition:
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    top 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.burger span:nth-child(1) {
  top: 0;
}

.burger span:nth-child(2) {
  top: 12px;
}

.burger.is-open span:nth-child(1) {
  top: 6px;
  transform: rotate(45deg);
}

.burger.is-open span:nth-child(2) {
  top: 6px;
  transform: rotate(-45deg);
}

/* Mobile links (anchor & button) */
.mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  border: 0;
  border-bottom: 1px solid rgb(255 255 255 / 10%);
  background: none;
  color: rgb(255 255 255 / 60%);
  font-family: 'Oswald', sans-serif;
  font-size: 34px;
  font-style: italic;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  transition: color 0.3s ease;
}

.mobile-link.is-active,
.mobile-link:hover {
  color: #fff;
}

/* CTA mobile: style lengkap & mandiri (tidak bergantung utility Tailwind,
   jadi tidak bisa ditimpa oleh .mobile-link) */
.mobile-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
  padding: 16px 24px;
  border: 1px solid #fff;
  border-radius: 9999px;
  background: #fff;
  color: #000;
  font-family: 'Oswald', sans-serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-align: center;
  text-transform: uppercase;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

.mobile-cta:hover,
.mobile-cta:active {
  background: transparent;
  color: #fff;
}

/* Accordion halus (animasi tinggi lewat grid rows) */
.accordion {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.4s ease;
}

.accordion.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.accordion-inner {
  overflow: hidden;
  min-height: 0;
}

/* Menu mobile: terbuka seperti lingkaran yang membesar dari tombol X */
.menu-enter-active {
  transition:
    clip-path 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.4s ease;
}

.menu-leave-active {
  transition:
    clip-path 0.55s cubic-bezier(0.76, 0, 0.24, 1),
    opacity 0.4s ease 0.1s;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  clip-path: circle(0% at calc(100% - 40px) 44px);
}

.menu-enter-to,
.menu-leave-from {
  opacity: 1;
  clip-path: circle(150% at calc(100% - 40px) 44px);
}

/* Isi menu muncul berurutan */
.menu-enter-active .mobile-link,
.menu-enter-active .mobile-foot {
  transition:
    opacity 0.7s ease,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.3s ease;
  transition-delay: calc(var(--i, 0) * 70ms + 220ms), calc(var(--i, 0) * 70ms + 220ms), 0s;
}

.menu-enter-from .mobile-link,
.menu-enter-from .mobile-foot {
  opacity: 0;
  transform: translateY(24px);
}

/* CTA ikut muncul berurutan (sebelumnya numpang di .mobile-link) */
.menu-enter-active .mobile-cta {
  transition:
    opacity 0.7s ease,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.3s ease,
    color 0.3s ease;
  transition-delay:
    calc(var(--i, 0) * 70ms + 220ms),
    calc(var(--i, 0) * 70ms + 220ms),
    0s,
    0s;
}

.menu-enter-from .mobile-cta {
  opacity: 0;
  transform: translateY(24px);
}

@media (prefers-reduced-motion: reduce) {
  .nav-shell,
  .nav-row,
  .nav-logo,
  .nav-indicator,
  .burger span,
  .mobile-link,
  .mobile-cta,
  .accordion,
  .menu-enter-active,
  .menu-leave-active,
  .menu-enter-active .mobile-link,
  .menu-enter-active .mobile-cta,
  .dropdown-enter-active,
  .dropdown-leave-active {
    transition: none !important;
  }

  .menu-enter-from,
  .menu-leave-to {
    clip-path: none;
  }
}
</style>