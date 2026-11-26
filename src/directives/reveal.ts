// src/directives/reveal.ts
import type { DirectiveBinding } from 'vue'

/* ------------------------------------------------------------------ *
 * v-reveal
 * Fade + naik untuk elemen kecil (kartu, heading). Berulang: class
 * .is-visible dicabut saat elemen keluar layar. Class .reveal /
 * .is-visible didefinisikan di <style scoped> tiap komponen.
 * ------------------------------------------------------------------ */
type RevealEl = HTMLElement & { __revealObserver?: IntersectionObserver }

export const vReveal = {
  mounted(el: RevealEl) {
    el.classList.add('reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Tunda 2 frame supaya state opacity:0 sempat ter-paint
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                entry.target.classList.add('is-visible')
              })
            })
          } else {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    el.__revealObserver = observer
    observer.observe(el)
  },

  unmounted(el: RevealEl) {
    el.__revealObserver?.unobserve(el)
    el.__revealObserver?.disconnect()
  },
}

/* ------------------------------------------------------------------ *
 * v-fade-section
 * Fade in untuk SELURUH section, berulang setiap section masuk layar.
 * Pakai di root <section>:  <section v-fade-section> ...
 * Opsional: v-fade-section="{ duration: 1200 }"
 *
 * Sengaja hanya opacity (tanpa transform) supaya elemen position:fixed
 * di dalam section (mis. lightbox Gallery) tidak terpengaruh.
 * Styling dipasang inline, jadi tidak butuh CSS tambahan.
 * ------------------------------------------------------------------ */
type FadeEl = HTMLElement & { __fadeObserver?: IntersectionObserver }

interface FadeOptions {
  duration?: number
}

export const vFadeSection = {
  mounted(el: FadeEl, binding: DirectiveBinding<FadeOptions | undefined>) {
    // Hormati pengaturan "reduce motion"
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const duration = binding.value?.duration ?? 900

    el.style.opacity = '0'
    el.style.transition = `opacity ${duration}ms ease`

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return

        requestAnimationFrame(() => {
          el.style.opacity = entry.isIntersecting ? '1' : '0'
        })
      },
      // Mulai fade saat ~12% tinggi layar dari section sudah terlihat
      { threshold: 0, rootMargin: '0px 0px -12% 0px' }
    )

    el.__fadeObserver = observer
    observer.observe(el)
  },

  unmounted(el: FadeEl) {
    el.__fadeObserver?.disconnect()
  },
}