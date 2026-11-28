import { createRouter, createWebHistory } from "vue-router";

import picture from "@/page/picture.vue";
import home from "@/page/home.vue";
import services from "@/page/services.vue";
import otherServices from "@/page/other-services.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: home,
    meta: {
      title: "Sports Photography & Documentation",
      description:
        "Myhome Photosports menyediakan layanan fotografi dan dokumentasi olahraga untuk mengabadikan momen terbaik setiap pertandingan.",
    },
  },
  {
    path: "/picture",
    name: "Picture",
    component: picture,
    meta: {
      title: "Sports Photography Portfolio",
      description:
        "Lihat koleksi foto dan dokumentasi pertandingan olahraga dari Myhome Photosports.",
    },
  },
  {
    path: "/services",
    name: "Services",
    component: services,
    meta: {
      title: "Sports Photography Services",
      description:
        "Jelajahi layanan dokumentasi olahraga Myhome Photosports, mulai dari sepak bola, futsal, basket, hingga event olahraga lainnya.",
    },
  },
  {
    path: "/other-services",
    name: "OtherServices",
    component: otherServices,
    meta: {
      title: "Other Services",
      description:
        "Temukan layanan lain dari Myhome Group melalui Myhome Photosports.",
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior() {
    return { top: 0 };
  },
});

const SITE_NAME = "Myhome Photosports";
const DEFAULT_IMAGE =
  "https://ik.imagekit.io/iqiparffsc/MyhomeAssets/LOGO/White%20Vertikal.png";

function updateMeta(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let element = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

router.afterEach((to) => {
  const pageTitle = to.meta.title as string | undefined;
  const description = to.meta.description as string | undefined;

  const title = pageTitle
    ? `${pageTitle} | ${SITE_NAME}`
    : SITE_NAME;

  const pageDescription =
    description ??
    "Fotografi dan dokumentasi olahraga bersama Myhome Photosports.";

  const canonicalUrl = new URL(to.path, window.location.origin).href;

  document.title = title;

  // Basic SEO
  updateMeta("name", "description", pageDescription);

  // Open Graph
  updateMeta("property", "og:title", title);
  updateMeta("property", "og:description", pageDescription);
  updateMeta("property", "og:url", canonicalUrl);
  updateMeta("property", "og:image", DEFAULT_IMAGE);
  updateMeta("property", "og:site_name", SITE_NAME);

  // Twitter Card
  updateMeta("name", "twitter:title", title);
  updateMeta("name", "twitter:description", pageDescription);
  updateMeta("name", "twitter:image", DEFAULT_IMAGE);

  // Canonical URL
  let canonical = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }

  canonical.href = canonicalUrl;
});

export default router;