<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import loading from "@/components/parts/loading.vue";

const preloadImages = [
  'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MAIN%20DISPLAY%20HERO%20SECTION%20(1%20of%201).jpg',
];

const showLoading = ref(true);

const router = useRouter();

// Tampilkan loading hanya saat pindah halaman (path berbeda).
// Filter kategori di gallery (ubah query saja, path sama) tidak memicu loading
// agar layar tidak berkedip saat klik tombol Liga 1 / Event / dst.
router.beforeEach((to, from) => {
  if (to.path !== from.path) {
    showLoading.value = true;
  }
});

const onLoadingDone = (): void => {
  // Tunggu animasi keluar (slide up) selesai sebelum loading dihapus dari DOM
  setTimeout(() => {
    showLoading.value = false;
  }, 900); // sama durasi dengan .loader-leave-active di loading.vue
};
</script>

<template>
  <loading v-if="showLoading" :images="preloadImages" @done="onLoadingDone" />
  <RouterView />
</template>

<style scoped>
/* Pastikan loading screen selalu di terdepan soal z-index */
:deep(.loader) {
  z-index: 9999;
}
</style>