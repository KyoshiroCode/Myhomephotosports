<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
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

const NAVBAR_OFFSET = 72

const isMenuOpen = ref(false)
const scrolled = ref(false)
const progress = ref(0)
const activeHref = ref('/')

const isHome = computed(() => route.path === '/')
// Transparan hanya di paling atas halaman Home (di atas hero)
const isSolid = computed(
  () => scrolled.value || !isHome.value || isMenuOpen.value
)

const closeMenu = (): void => {
  isMenuOpen.value = false
}

/* ---------- Scroll state + scroll spy ---------- */
let ticking = false

const updateScroll = (): void => {
  const y = window.scrollY
  scrolled.value = y > 24

  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(y / max, 1) : 0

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

const onKeydown = (e: KeyboardEvent): void => {
  if (e.key === 'Escape') closeMenu()
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})

// Kunci scroll body saat menu mobile terbuka
watch(isMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

// Tutup menu & hitung ulang state saat pindah halaman
watch(
  () => route.fullPath,
  async () => {
    closeMenu()
    await nextTick()
    updateScroll()
  }
)

/* ---------- Navigasi ---------- */
const scrollToSection = async (href: string): Promise<void> => {
  closeMenu()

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

  const target = document.querySelector(href)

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
    <nav
      class="relative border-b transition-all duration-500"
      :class="
        isSolid
          ? 'border-white/10 bg-black/85 shadow-lg shadow-black/20 backdrop-blur-md'
          : 'border-transparent bg-gradient-to-b from-black/60 to-transparent'
      "
    >
      <div
        class="mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 lg:px-10"
        :class="scrolled ? 'h-16' : 'h-20'"
      >
        <!-- Logo (diinvert jadi putih agar terbaca di background gelap) -->
        <a
          href="/"
          class="flex shrink-0 items-center"
          aria-label="MyHome Photosports - Home"
          @click.prevent="scrollToSection('/')"
        >
          <img
            src="/Assets/icon-removebg-preview.png"
            alt="MyHome Photosports"
            class="w-auto object-contain brightness-0 invert transition-all duration-500"
            :class="scrolled ? 'h-8' : 'h-10'"
          />
        </a>

        <!-- Desktop navigation -->
        <div class="hidden items-center gap-9 lg:flex">
          <a
            v-for="link in navLinks"
            :key="link.label"
            :href="link.href"
            class="nav-link"
            :class="{ 'is-active': activeHref === link.href }"
            @click.prevent="scrollToSection(link.href)"
          >
            {{ link.label }}
          </a>
        </div>

        <!-- Desktop CTA -->
        <a
          href="#contact-section"
          class="group hidden items-center gap-3 rounded-full border border-white bg-white px-6 py-2.5 font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-transparent hover:text-white lg:inline-flex"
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
        class="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-white/80 transition-opacity duration-300"
        :class="scrolled ? 'opacity-100' : 'opacity-0'"
        :style="{ transform: `scaleX(${progress})` }"
      ></div>
    </nav>

    <!-- Mobile menu (sibling dari nav supaya tidak terkena backdrop-filter) -->
    <Transition name="menu">
      <div
        v-if="isMenuOpen"
        id="mobile-menu"
        class="fixed inset-0 z-[-1] overflow-y-auto bg-black pt-28 lg:hidden"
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

        <div class="relative mx-auto flex min-h-full max-w-7xl flex-col px-5 pb-10">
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

          <a
            href="#contact-section"
            class="mobile-link mobile-cta mt-8 justify-center rounded-full border border-white bg-white py-4 text-center text-sm font-bold tracking-[0.2em] text-black"
            :style="{ transitionDelay: `${navLinks.length * 70 + 120}ms` }"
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
/* Desktop link */
.nav-link {
  position: relative;
  color: rgb(255 255 255 / 70%);
  font-family: 'Oswald', sans-serif;
  font-size: 13px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: color 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 100%;
  height: 2px;
  background: #fff;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.nav-link:hover,
.nav-link.is-active {
  color: #fff;
}

.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
  transform-origin: left;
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

/* Mobile links */
.mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  border-bottom: 1px solid rgb(255 255 255 / 10%);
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

@media (prefers-reduced-motion: reduce) {
  .nav-link::after,
  .burger span,
  .mobile-link,
  .menu-enter-active,
  .menu-leave-active {
    transition: none !important;
  }
}
</style>