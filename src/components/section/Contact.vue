<script setup lang="ts">
import { ref } from 'vue'
import { vReveal } from '@/directives/reveal'

interface ContactInfo {
  title: string
  value: string
  description: string
  icon: string
  link: string
}

const contactInfo: ContactInfo[] = [
  {
    title: 'Email',
    value: 'myhomephotosports@gmail.com',
    description: 'Hubungi kami melalui email',
    icon: '✉',
    link: 'mailto:myhomephotosports@gmail.com',
  },
  {
    title: 'WhatsApp',
    value: '+62 858-1556-4801',
    description: 'Diskusikan kebutuhan Anda',
    icon: '◉',
    link: 'https://wa.me/6285815564801',
  },
  {
    title: 'Instagram',
    value: '@myhome.photosports',
    description: 'Lihat karya terbaru kami',
    icon: '◎',
    link: 'https://www.instagram.com/myhome.photosports',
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

    <div class="container relative mx-auto px-4 md:px-6">
      <!-- Header -->
      <div v-reveal class="mb-16 text-center">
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

        <p class="mx-auto mt-5 max-w-xl font-['Oswald'] leading-relaxed text-gray-600">
          Punya rencana mengadakan pertandingan, turnamen, atau event olahraga?
          Percayakan kebutuhan dokumentasi Anda kepada MyHome Photosports.
          Kami siap menjadi bagian dari setiap momen berharga Anda.
        </p>
      </div>

      <!-- Contact Content -->
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <!-- Left: Contact Information (panel gelap sebagai aksen) -->
        <div
          v-reveal
          class="contact-card relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 p-8 text-white md:p-10 lg:col-span-2"
        >
          <div class="relative z-10">
            <span
              class="font-['Oswald'] text-sm uppercase tracking-widest text-gray-400"
            >
              Contact Information
            </span>

            <h3
              class="mt-4 font-['Oswald'] text-3xl font-bold uppercase leading-tight md:text-4xl"
            >
              Let's Work
              <span class="text-gray-400">Together.</span>
            </h3>

            <p class="mt-5 text-sm leading-relaxed text-gray-400">
              Kami siap membantu kebutuhan fotografi dan dokumentasi olahraga
              Anda. Jangan ragu untuk menghubungi tim kami.
            </p>

            <div class="mt-12 space-y-8">
              <a
                v-for="contact in contactInfo"
                :key="contact.title"
                :href="contact.link"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex items-center gap-5"
              >
                <div
                  class="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 text-xl transition duration-300 group-hover:bg-white group-hover:text-black"
                >
                  {{ contact.icon }}
                </div>

                <div>
                  <span
                    class="font-['Oswald'] text-xs uppercase tracking-widest text-gray-500"
                  >
                    {{ contact.title }}
                  </span>

                  <h4
                    class="font-['Oswald'] text-lg font-bold uppercase transition group-hover:text-gray-400"
                  >
                    {{ contact.value }}
                  </h4>

                  <p class="text-xs text-gray-400">
                    {{ contact.description }}
                  </p>
                </div>
              </a>
            </div>

            <div
              class="mt-16 flex items-center justify-between border-t border-white/20 pt-6"
            >
              <span
                class="font-['Oswald'] text-xs uppercase tracking-widest text-gray-500"
              >
                MyHome Photosports
              </span>

              <span class="font-['Oswald'] text-4xl font-bold text-white/10">
                01
              </span>
            </div>
          </div>
        </div>

        <!-- Right: Contact Form -->
        <div
          v-reveal
          class="contact-card rounded-2xl border border-black/10 bg-gray-50 p-8 md:p-10 lg:col-span-3"
          style="--reveal-delay: 150ms"
        >
          <div class="mb-10">
            <span
              class="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500"
            >
              Send Us A Message
            </span>

            <h3
              class="mt-2 font-['Oswald'] text-3xl font-bold uppercase text-black md:text-4xl"
            >
              Kirim Pesan
            </h3>

            <p class="mt-3 text-sm text-gray-600">
              Isi formulir di bawah ini untuk memulai konsultasi bersama kami.
            </p>
          </div>

          <form class="space-y-6" @submit.prevent="handleSubmit">
            <!-- Name & Email -->
            <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label
                  for="name"
                  class="mb-2 block font-['Oswald'] text-sm font-bold uppercase tracking-wider text-black"
                >
                  Nama Lengkap
                </label>

                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  placeholder="Masukkan nama Anda"
                  required
                  class="w-full rounded-lg border border-black/15 bg-white px-4 py-4 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>

              <div>
                <label
                  for="email"
                  class="mb-2 block font-['Oswald'] text-sm font-bold uppercase tracking-wider text-black"
                >
                  Email
                </label>

                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  placeholder="email@example.com"
                  required
                  class="w-full rounded-lg border border-black/15 bg-white px-4 py-4 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            <!-- Subject -->
            <div>
              <label
                for="subject"
                class="mb-2 block font-['Oswald'] text-sm font-bold uppercase tracking-wider text-black"
              >
                Subjek
              </label>

              <select
                id="subject"
                v-model="form.subject"
                required
                class="w-full rounded-lg border border-black/15 bg-white px-4 py-4 text-sm text-black outline-none transition focus:border-black focus:ring-1 focus:ring-black"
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
            </div>

            <!-- Message -->
            <div>
              <label
                for="message"
                class="mb-2 block font-['Oswald'] text-sm font-bold uppercase tracking-wider text-black"
              >
                Pesan Anda
              </label>

              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                placeholder="Ceritakan kebutuhan dokumentasi Anda..."
                required
                class="w-full resize-none rounded-lg border border-black/15 bg-white px-4 py-4 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-1 focus:ring-black"
              ></textarea>
            </div>

            <!-- Submit -->
            <button
              type="submit"
              class="group flex w-full items-center justify-center gap-4 rounded-lg bg-black px-10 py-4 font-['Oswald'] font-bold uppercase tracking-widest text-white transition duration-300 hover:bg-neutral-800 md:w-auto"
            >
              Kirim Pesan

              <svg
                class="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 12h14m-7-7l7 7-7 7"
                />
              </svg>
            </button>

            <p class="text-xs text-gray-500">
              Pesan akan diteruskan melalui WhatsApp.
            </p>
          </form>
        </div>
      </div>

      <!-- Bottom CTA -->
      <div
        v-reveal
        class="mt-16 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 md:flex-row"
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

@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>