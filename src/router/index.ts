import { createRouter, createWebHistory } from "vue-router";

import picture from "@/page/picture.vue";
import home from "@/page/home.vue";
import services from "@/page/services.vue";
import otherServices from "@/page/other-services.vue";

const routes = [
    {
        path: '/',
        name: 'Home',
        component: home,
    },
    {
        path: '/picture',
        name: 'Picture',
        component: picture,
    },
    {
        path: '/services',
        name: 'Services',
        component: services,
    },
    {
        path: '/other-services',
        name: 'OtherServices',
        component: otherServices,
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,

    scrollBehavior() {
    return { top: 0 };
  },

});

export default router;