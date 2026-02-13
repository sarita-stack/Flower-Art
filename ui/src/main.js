import { createApp } from "vue";
import PrimeVue from "primevue/config";
import ToastService from "primevue/toastservice";
import App from "./App.vue";
import router from "./router";
import { setAdminHeader } from "./services/api";
import "primevue/resources/themes/lara-light-green/theme.css";
import "primevue/resources/primevue.min.css";
import "primeicons/primeicons.css";
import "./assets/main.css";

const existingAdminKey = localStorage.getItem("flower_admin_key");
if (existingAdminKey) {
  setAdminHeader(existingAdminKey);
}

const app = createApp(App);

app.use(router);
app.use(PrimeVue, { ripple: true });
app.use(ToastService);

app.mount("#app");
