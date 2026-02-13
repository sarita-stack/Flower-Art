import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ContactView from "../views/ContactView.vue";
import AdminLoginView from "../views/AdminLoginView.vue";
import AdminDashboardView from "../views/AdminDashboardView.vue";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/contact", name: "contact", component: ContactView },
  { path: "/admin", name: "admin-login", component: AdminLoginView },
  {
    path: "/admin/dashboard",
    name: "admin-dashboard",
    component: AdminDashboardView,
    meta: { adminOnly: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from, next) => {
  if (!to.meta.adminOnly) {
    next();
    return;
  }

  const key = localStorage.getItem("flower_admin_key");
  if (!key) {
    next({ name: "admin-login" });
    return;
  }

  next();
});

export default router;