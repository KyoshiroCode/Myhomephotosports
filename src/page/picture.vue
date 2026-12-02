<script setup lang="ts">
import { useSEO } from "@/composables/useSEO";

useSEO({
  title: "Picture | Myhome Photosports - Galeri Foto Olahraga",
  description: "Koleksi galeri foto hasil dokumentasi acara olahraga dan event sport oleh Myhome Photosports.",
  url: "https://myhomephotosports.com/picture",
});

import Pictures from '@/components/section/pictures.vue';
</script>

<template>
  <Pictures/>
</template>