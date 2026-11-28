<script setup lang="ts">
import { ref } from 'vue'
import { vReveal } from '@/directives/reveal'

interface ContactInfo {
  title: string
  value: string
  description: string
  // Path SVG (gaya outline)
  icon: string[]
  link: string
}

const ADDRESS = 'Jl. Sahara Kertonegoro, Jenggawah, Jember, Jawa Timur 68171'

const contactInfo: ContactInfo[] = [
  {
    title: 'Email',
    value: 'myhomephotosports@gmail.com',
    description: 'Hubungi kami melalui email',
    icon: [
      'M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z',
      'M3 8l9 6 9-6',
    ],
    link: 'mailto:myhomephotosports@gmail.com',
  },
  {
    title: 'WhatsApp',
    value: '+62 858-1556-4801',
    description: 'Diskusikan kebutuhan Anda',
    icon: [
      'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    ],
    link: 'https://wa.me/6285815564801',
  },
  {
    title: 'Instagram',
    value: '@myhome.photosports',
    description: 'Lihat karya terbaru kami',
    icon: [
      'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z',
      'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z',
      'M17.5 6.5h.01',
    ],
    link: 'https://www.instagram.com/myhome.photosports',
  },
  {
    title: 'Lokasi',
    value: 'Jember, Jawa Timur',
    description: ADDRESS,
    icon: [
      'M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z',
      'M15 11a3 3 0 11-6 0 3 3 0 016 0z',
    ],
    link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
  },
]

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const handleSubmit = (): void => {
  const phoneNumber = '6285815564801'

  const message = `
Halo MyHome Photosports!

Nama: ${form.value.name}
Email: ${form.value.email}
Subjek: ${form.value.subject}

Pesan:
${form.value.message}
  `

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section
    id="contact-section"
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

    <!-- Watermark outline -->
    <div
      class="contact-watermark pointer-events-none absolute -bottom-6 -left-4 select-none font-['Oswald'] font-extrabold uppercase italic leading-none"
      aria-hidden="true"
    >
      Contact
    </div>

    <div class="container relative mx-auto px-4 md:px-6">
      <!-- Header -->
      <div v-reveal class="mb-14 text-center md:mb-16">
        <span
          class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-500"
        >
          Contact Information
        </span>

        <h2
          class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic tracking-tight md:text-6xl"
        >
          Let's Work Together
        </h2>

        <div class="mx-auto mt-5 flex items-center justify-center gap-2">
          <span class="h-1 w-10 bg-black"></span>
          <span class="h-1 w-10 bg-gray-300"></span>
        </div>

        <p
          class="mx-auto mt-5 max-w-xl font-['Oswald'] leading-relaxed text-gray-600"
        >
          Punya rencana mengadakan pertandingan, turnamen, atau event olahraga?
          Percayakan kebutuhan dokumentasi Anda kepada MyHome Photosports.
          Kami siap menjadi bagian dari setiap momen berharga Anda.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
        <!-- Kiri: info kontak -->
        <div
          v-reveal
          class="contact-from-left min-w-0 lg:col-span-2"
        >
          <div class="flex items-center gap-4">
            <span class="h-px w-10 bg-black/40"></span>
            <span
              class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-500"
            >
              Get In Touch
            </span>
          </div>

          <h3
            class="mt-4 font-['Oswald'] text-4xl font-extrabold uppercase italic leading-tight tracking-tight md:text-5xl"
          >
            Hubungi
            <span class="block text-gray-400">Kami</span>
          </h3>

          <p
            class="mt-4 max-w-md font-['Oswald'] leading-relaxed text-gray-600"
          >
            Kami siap membantu kebutuhan fotografi dan dokumentasi olahraga
            Anda. Jangan ragu untuk menghubungi tim kami.
          </p>

          <div class="mt-8 space-y-3">
            <a
              v-for="(contact, index) in contactInfo"
              :key="contact.title"
              v-reveal
              :href="contact.link"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-tile group flex items-center gap-4 rounded-2xl border border-black/10 bg-gray-50 p-4 sm:p-5"
              :style="{ '--reveal-delay': `${index * 80}ms` }"
            >
              <span
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black text-white transition-transform duration-500 group-hover:scale-110"
              >
                <svg
                  class="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path v-for="d in contact.icon" :key="d" :d="d" />
                </svg>
              </span>

              <!-- min-w-0 + break-words: email panjang tidak lagi keluar dari kartu di HP -->
              <span class="min-w-0 flex-1">
                <span
                  class="block font-['Oswald'] text-[11px] uppercase tracking-[0.25em] text-gray-500"
                >
                  {{ contact.title }}
                </span>
                <span
                  class="mt-0.5 block break-words font-['Oswald'] text-base font-bold uppercase leading-snug tracking-wide sm:text-lg"
                >
                  {{ contact.value }}
                </span>
                <span
                  class="mt-0.5 block break-words font-['Oswald'] text-xs leading-snug text-gray-500"
                >
                  {{ contact.description }}
                </span>
              </span>

              <svg
                class="h-4 w-4 shrink-0 text-gray-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black"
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
          </div>
        </div>

        <!-- Kanan: form -->
        <div
          v-reveal
          class="contact-from-right contact-form min-w-0 rounded-3xl border border-black/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.25)] sm:p-8 md:p-10 lg:col-span-3"
          style="--reveal-delay: 150ms"
        >
          <div class="mb-8">
            <div class="flex items-center gap-4">
              <span class="h-px w-10 bg-black/40"></span>
              <span
                class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-500"
              >
                Send Us A Message
              </span>
            </div>

            <h3
              class="mt-4 font-['Oswald'] text-3xl font-extrabold uppercase italic tracking-tight md:text-4xl"
            >
              Kirim Pesan
            </h3>

            <p class="mt-3 font-['Oswald'] text-gray-600">
              Isi formulir di bawah ini untuk memulai konsultasi bersama kami.
            </p>
          </div>

          <form class="space-y-5" @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  for="name"
                  class="mb-2 block font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black"
                >
                  Nama Lengkap
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  autocomplete="name"
                  placeholder="Masukkan nama Anda"
                  required
                  class="w-full rounded-xl border border-black/15 bg-gray-50 px-4 py-3.5 text-base text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white focus:ring-1 focus:ring-black"
                />
              </div>

              <div>
                <label
                  for="email"
                  class="mb-2 block font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black"
                >
                  Email
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  autocomplete="email"
                  placeholder="email@example.com"
                  required
                  class="w-full rounded-xl border border-black/15 bg-gray-50 px-4 py-3.5 text-base text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            <div>
              <label
                for="subject"
                class="mb-2 block font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black"
              >
                Subjek
              </label>

              <div class="relative">
                <select
                  id="subject"
                  v-model="form.subject"
                  required
                  class="w-full appearance-none rounded-xl border border-black/15 bg-gray-50 px-4 py-3.5 pr-12 text-base text-black outline-none transition focus:border-black focus:bg-white focus:ring-1 focus:ring-black"
                  :class="form.subject ? 'text-black' : 'text-gray-400'"
                >
                  <option value="" disabled>Pilih kebutuhan layanan</option>
                  <option value="Dokumentasi Sepak Bola">Dokumentasi Sepak Bola</option>
                  <option value="Dokumentasi Minisoccer">Dokumentasi Minisoccer</option>
                  <option value="Dokumentasi Futsal">Dokumentasi Futsal</option>
                  <option value="Dokumentasi Basket">Dokumentasi Basket</option>
                  <option value="Dokumentasi Padel &amp; Tenis">Dokumentasi Padel &amp; Tenis</option>
                  <option value="Dokumentasi Event Olahraga">Dokumentasi Event Olahraga</option>
                  <option value="Layanan Lainnya">Layanan Lainnya</option>
                </select>

                <svg
                  class="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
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
              </div>
            </div>

            <div>
              <label
                for="message"
                class="mb-2 block font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-black"
              >
                Pesan Anda
              </label>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                placeholder="Ceritakan kebutuhan dokumentasi Anda..."
                required
                class="w-full resize-none rounded-xl border border-black/15 bg-gray-50 px-4 py-3.5 text-base text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white focus:ring-1 focus:ring-black"
              ></textarea>
            </div>

            <button
              type="submit"
              class="group flex w-full items-center justify-center gap-4 rounded-full border border-black bg-black px-10 py-4 font-['Oswald'] text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-transparent hover:text-black md:w-auto"
            >
              Kirim Pesan
              <svg
                class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2"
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
            </button>

            <p
              class="flex items-center gap-2 font-['Oswald'] text-xs text-gray-500"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-black"></span>
              Pesan akan diteruskan melalui WhatsApp.
            </p>
          </form>
        </div>
      </div>

      <!-- Bottom -->
      <div
        v-reveal
        class="mt-16 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 text-center md:flex-row md:text-left"
      >
        <p
          class="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500"
        >
          MyHome Photosports — Professional Sports Photography &amp; Documentation
        </p>

        <span
          class="font-['Oswald'] text-sm font-bold uppercase tracking-widest text-black"
        >
          Capture The Moment. Tell The Story.
        </span>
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

/* Kiri & kanan masuk dari samping di desktop */
@media (min-width: 1024px) {
  .contact-from-left.reveal {
    transform: translateX(-56px);
  }

  .contact-from-right.reveal {
    transform: translateX(56px);
  }

  .contact-from-left.reveal.is-visible,
  .contact-from-right.reveal.is-visible {
    transform: translateX(0);
  }
}

/* Watermark outline */
.contact-watermark {
  font-size: clamp(110px, 20vw, 300px);
  color: transparent;
  -webkit-text-stroke: 1px rgb(0 0 0 / 6%);
}

/* Kartu kontak: reveal + hover digabung */
.contact-tile {
  isolation: isolate;
}

.contact-tile.reveal {
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.5s ease,
    border-color 0.5s ease,
    background-color 0.5s ease;
  transition-delay: var(--reveal-delay, 0s), var(--reveal-delay, 0s), 0s, 0s, 0s;
}

.contact-tile.reveal.is-visible:hover {
  transform: translateY(-4px);
  border-color: rgb(0 0 0 / 35%);
  background-color: #fff;
  box-shadow: 0 16px 32px rgb(0 0 0 / 10%);
  transition-delay: 0s;
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .contact-tile {
    transition: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }
}
</style>