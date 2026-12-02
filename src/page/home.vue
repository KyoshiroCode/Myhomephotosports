<script setup lang="ts">
import { useSEO } from "@/composables/useSEO";

useSEO({
  title: "Myhome Photosports - Fotografi & Videografi Olahraga Profesional",
  description: "Jasa fotografi dan videografi profesional untuk acara olahraga, liga, dan event sport di Indonesia. Hasilkan momen terbaik dengan kualitas tinggi.",
  url: "https://myhomephotosports.com/",
});

import Hero from "@/components/section/Hero.vue";
import Navbar from "@/components/parts/navbar.vue";
import About from "@/components/section/About.vue";
import Service from "@/components/section/Service.vue";
import portofolio from "@/components/section/Portofolio.vue";
import OurConnection from "@/components/section/OurConnection.vue";
import Footer from "@/components/parts/footer.vue";
import  Contact from "@/components/section/Contact.vue";
import Label from "@/components/parts/label..vue";
</script>

<template>
  <Navbar/>
  <Hero/>
  <OurConnection/>
  <About/>
  <Service/>
  <portofolio/>
  <Contact/>
  <Footer/>
</template>