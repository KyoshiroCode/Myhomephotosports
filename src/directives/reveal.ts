// src/directives/reveal.ts
import type { Directive } from 'vue'

/* ------------------------------------------------------------------ *
 * Helper bersama
 * ------------------------------------------------------------------ */
const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Satu callback IntersectionObserver bisa membawa beberapa entry untuk elemen
// yang sama. Yang dipakai hanya yang TERAKHIR (kondisi paling baru), supaya
// elemen tidak "ketarik" ke state lama.
const latestPerTarget = (
  entries: IntersectionObserverEntry[]
): IntersectionObserverEntry[] => {
  const map = new Map<Element, IntersectionObserverEntry>()
  for (const entry of entries) map.set(entry.target, entry)
  return Array.from(map.values())
}

/* ------------------------------------------------------------------ *
 * v-reveal
 * Fade + naik untuk elemen kecil (kartu, heading). Class .reveal /
 * .is-visible didefinisikan di CSS (lihat catatan di bawah file ini).
 *
 * Opsi:  v-reveal                    -> berulang (reset saat keluar layar)
 *        v-reveal="{ once: true }"   -> animasi sekali saja
 *
 * Kenapa sebelumnya kedip-kedip:
 *  1. Satu observer yang sama dipakai untuk MUNCUL dan HILANG. Saat elemen
 *     bergeser (translateY / hover) di pinggir batas layar, ia bolak-balik
 *     masuk-keluar tanpa henti. Sekarang pakai dua observer dengan
 *     "hysteresis": muncul begitu masuk zona reveal, tapi baru di-reset
 *     setelah elemen BENAR-BENAR keluar layar.
 *  2. Double requestAnimationFrame bisa telat jalan dan menambahkan
 *     .is-visible padahal elemen sudah keluar lagi. Sekarang langsung,
 *     tanpa rAF.
 *  3. Vue bisa menimpa atribut class (mis. elemen punya :class). Sekarang
 *     class dipulihkan otomatis di hook `updated`.
 * ------------------------------------------------------------------ */
export interface RevealOptions {
  once?: boolean
}

interface RevealState {
  visible: boolean
  once: boolean
  timer?: ReturnType<typeof setTimeout>
}

// Elemen mulai muncul saat sudah masuk 48px dari tepi bawah layar
const SHOW_MARGIN = '0px 0px -48px 0px'
// will-change dilepas setelah animasi selesai (hemat memori GPU)
const WILL_CHANGE_MS = 1800

const states = new WeakMap<HTMLElement, RevealState>()

let observers: { show: IntersectionObserver; hide: IntersectionObserver } | null =
  null

const release = (el: HTMLElement): void => {
  observers?.show.unobserve(el)
  observers?.hide.unobserve(el)
}

const setVisible = (
  el: HTMLElement,
  state: RevealState,
  visible: boolean
): void => {
  if (state.visible === visible) return
  state.visible = visible
  clearTimeout(state.timer)

  if (visible) {
    el.style.willChange = 'opacity, transform'
    el.classList.add('is-visible')
    state.timer = setTimeout(() => {
      el.style.willChange = ''
    }, WILL_CHANGE_MS)
    if (state.once) release(el)
  } else {
    el.style.willChange = ''
    el.classList.remove('is-visible')
  }
}

const getObservers = () => {
  if (observers) return observers

  const show = new IntersectionObserver(
    (entries) => {
      for (const entry of latestPerTarget(entries)) {
        if (!entry.isIntersecting) continue
        const el = entry.target as HTMLElement
        const state = states.get(el)
        if (state) setVisible(el, state, true)
      }
    },
    { threshold: 0, rootMargin: SHOW_MARGIN }
  )

  // Reset hanya saat elemen sudah 100% di luar layar (tidak terlihat user)
  const hide = new IntersectionObserver(
    (entries) => {
      for (const entry of latestPerTarget(entries)) {
        if (entry.isIntersecting) continue
        const el = entry.target as HTMLElement
        const state = states.get(el)
        if (state && !state.once) setVisible(el, state, false)
      }
    },
    { threshold: 0, rootMargin: '0px' }
  )

  observers = { show, hide }
  return observers
}

export const vReveal: Directive<HTMLElement, RevealOptions | undefined> = {
  // beforeMount (bukan created): atribut class dari Vue sudah terpasang,
  // jadi class .reveal tidak tertimpa. Tetap terjadi SEBELUM elemen masuk DOM,
  // jadi tidak ada frame di mana elemen terlihat penuh lalu tiba-tiba hilang.
  beforeMount(el, binding) {
    el.classList.add('reveal')
    states.set(el, {
      visible: false,
      once: binding.value?.once ?? false,
    })
  },

  mounted(el) {
    const state = states.get(el)
    if (!state) return

    if (prefersReducedMotion()) {
      state.visible = true
      el.classList.add('is-visible')
      return
    }

    const { show, hide } = getObservers()
    show.observe(el)
    hide.observe(el)
  },

  // Kalau Vue me-render ulang dan menimpa class, pulihkan state-nya
  updated(el) {
    const state = states.get(el)
    if (!state) return
    el.classList.add('reveal')
    el.classList.toggle('is-visible', state.visible)
  },

  unmounted(el) {
    const state = states.get(el)
    if (state) clearTimeout(state.timer)
    release(el)
    states.delete(el)
  },
}

export interface FadeOptions {
  duration?: number
}

interface FadeState {
  visible: boolean
  duration: number
  show: IntersectionObserver
  hide: IntersectionObserver
}

const fadeStates = new WeakMap<HTMLElement, FadeState>()

const FADE_EASING = 'cubic-bezier(0.33, 1, 0.68, 1)'

const applyFadeStyle = (el: HTMLElement, state: FadeState): void => {
  el.style.transition = `opacity ${state.duration}ms ${FADE_EASING}`
  el.style.opacity = state.visible ? '1' : '0'
}

export const vFadeSection: Directive<HTMLElement, FadeOptions | undefined> = {
  beforeMount(el, binding) {
    // Hormati pengaturan "reduce motion"
    if (prefersReducedMotion()) return

    const duration = binding.value?.duration ?? 1000

    const setVisible = (visible: boolean): void => {
      const state = fadeStates.get(el)
      if (!state || state.visible === visible) return
      state.visible = visible
      el.style.opacity = visible ? '1' : '0'
    }

    const show = new IntersectionObserver(
      (entries) => {
        const entry = latestPerTarget(entries)[0]
        if (entry?.isIntersecting) setVisible(true)
      },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' }
    )

    const hide = new IntersectionObserver(
      (entries) => {
        const entry = latestPerTarget(entries)[0]
        if (entry && !entry.isIntersecting) setVisible(false)
      },
      { threshold: 0, rootMargin: '0px' }
    )

    const state: FadeState = { visible: false, duration, show, hide }
    fadeStates.set(el, state)
    applyFadeStyle(el, state)
  },

  mounted(el) {
    const state = fadeStates.get(el)
    if (!state) return
    state.show.observe(el)
    state.hide.observe(el)
  },

  // Kalau root section punya :style dan Vue menimpa style inline, pulihkan
  updated(el) {
    const state = fadeStates.get(el)
    if (state) applyFadeStyle(el, state)
  },

  unmounted(el) {
    const state = fadeStates.get(el)
    if (!state) return
    state.show.disconnect()
    state.hide.disconnect()
    fadeStates.delete(el)
  },
}
