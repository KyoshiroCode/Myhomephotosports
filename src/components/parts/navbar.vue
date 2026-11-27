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
    logo: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/White.png',
    stage: 'dark',
  },
  {
    name: 'BarBar PlayStation',
    offerings: 'PS4 · PS5 · Nintendo Switch OLED',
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
  document.body.style.overflow = ''
})

// Kunci scroll body saat menu mobile terbuka
watch(isMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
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
  closeMenu()
  isOtherOpen.value = false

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
    <!-- transform dipasang di nav (bukan header) supaya menu mobile yang fixed tidak terpengaruh -->
    <nav class="nav-shell relative" :class="{ 'is-hidden': hidden }">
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

        <!-- Mobile toggle -->
        <button
          type="button"
          class="relative flex h-10 w-10 items-center justify-center lg:hidden"
          :aria-expanded="isMenuOpen"
          aria-label="Toggle navigation menu"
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

    <!-- Mobile menu (sibling dari nav supaya tidak terkena backdrop-filter / transform) -->
    <Transition name="menu">
      <div
        v-if="isMenuOpen"
        id="mobile-menu"
        class="fixed inset-0 z-50 overflow-y-auto bg-black pt-32 lg:hidden backdrop-blur-sm"
      >
        <!-- Overlay mencegah klik di belakang saat menu mobile terbuka -->
        <div
          class="absolute inset-0 bg-black/90 backdrop-blur-sm"
          @click="isMenuOpen = false"
        ></div>

        <!-- Grid accent -->
        <div
          class="pointer-events-none absolute inset-0 opacity-[0.05]"
          style="
            background-image: linear-gradient(#fff 1px, transparent 1px),
              linear-gradient(90deg, #fff 1px, transparent 1px);
            background-size: 64px 64px;
          "
        ></div>

        <div class="relative z-10 mx-auto flex min-h-full max-w-7xl flex-col px-5 pb-10">
          <a
            v-for="(link, index) in navLinks"
            :key="link.label"
            :href="link.href"
            class="mobile-link"
            :class="{ 'is-active': activeHref === link.href }"
            :style="{ transitionDelay: `${index * 70 + 80}ms` }"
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
            :style="{ transitionDelay: `${navLinks.length * 70 + 80}ms` }"
            :aria-expanded="isMobileOtherOpen"
            @click="isMobileOtherOpen = !isMobileOtherOpen"
          >
            <span>Other Services</span>
            <svg
              class="h-5 w-5 text-white/50 transition-transform duration-300"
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

          <Transition name="collapse">
            <div
              v-if="isMobileOtherOpen"
              class="border-b border-white/10 py-2"
            >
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
          </Transition>

          <a
            href="#contact-section"
            class="mobile-link mobile-cta mt-8 justify-center rounded-full border border-white bg-white py-4 text-center text-sm font-bold tracking-[0.2em] text-black"
            :style="{ transitionDelay: `${(navLinks.length + 1) * 70 + 120}ms` }"
            @click.prevent="scrollToSection('#contact-section')"
          >
            Hubungi Kami
          </a>

          <p
            class="mt-auto pt-12 font-['Oswald'] text-xs uppercase tracking-[0.25em] text-gray-500"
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
  width: 26px;
  height: 14px;
}

.burger span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: #fff;
  transition:
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    top 0.4s cubic-bezier(0.22, 1, 0.36, 1);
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
  transition:
    color 0.3s ease,
    opacity 0.5s ease,
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.mobile-link.is-active,
.mobile-link:hover {
  color: #fff;
}

.mobile-cta {
  border-bottom: 1px solid #fff;
  font-size: 14px;
  font-style: normal;
}

.mobile-cta:hover {
  color: #000;
}

/* Menu transition */
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.3s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}

.menu-enter-from .mobile-link {
  opacity: 0;
  transform: translateY(18px);
}

.menu-leave-active .mobile-link {
  transition-delay: 0s !important;
}

/* Accordion mobile */
.collapse-enter-active,
.collapse-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.collapse-enter-from,
.collapse-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .nav-shell,
  .nav-row,
  .nav-logo,
  .nav-indicator,
  .burger span,
  .mobile-link,
  .menu-enter-active,
  .menu-leave-active,
  .dropdown-enter-active,
  .dropdown-leave-active,
  .collapse-enter-active,
  .collapse-leave-active {
    transition: none !important;
  }
}
</style>