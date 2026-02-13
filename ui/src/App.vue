<template>
  <div class="app-shell">
    <SiteNavbar />
    <router-view />
    <SiteFooter />
    <FloatingActions />
  </div>
</template>

<script setup>
import SiteNavbar from "./components/SiteNavbar.vue";
import SiteFooter from "./components/SiteFooter.vue";
import FloatingActions from "./components/FloatingActions.vue";
</script>