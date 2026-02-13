<template>
  <main class="page-container">
    <section class="card-shell login-card">
      <h1>Admin Panel Login</h1>
      <p>Enter your admin API key to manage products, categories and order status.</p>
      <div class="form-row">
        <InputText v-model="adminKey" type="password" placeholder="Admin API key" />
        <Button label="Login" @click="handleLogin" />
      </div>
    </section>
    <Toast />
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import Toast from "primevue/toast";
import { useToast } from "primevue/usetoast";
import { setAdminHeader } from "../services/api";

const adminKey = ref(localStorage.getItem("flower_admin_key") || "");
const toast = useToast();
const router = useRouter();

const handleLogin = () => {
  if (!adminKey.value) {
    toast.add({ severity: "warn", summary: "Required", detail: "Enter admin key", life: 2200 });
    return;
  }

  localStorage.setItem("flower_admin_key", adminKey.value);
  setAdminHeader(adminKey.value);
  router.push({ name: "admin-dashboard" });
};
</script>

<style scoped>
.login-card {
  max-width: 680px;
  margin: 2rem auto;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.6rem;
}

@media (max-width: 700px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>