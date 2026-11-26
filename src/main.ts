import './assets/main.css'

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { vFadeSection } from '@/directives/reveal'



createApp(App)
  .use(router)
  .directive('fade-section', vFadeSection)
  .mount("#app")