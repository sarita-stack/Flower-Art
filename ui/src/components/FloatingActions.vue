<template>
  <div class="fab-wrap">
    <a class="fab whatsapp" :href="whatsappUrl" target="_blank" rel="noreferrer">
      <i class="pi pi-whatsapp" />
    </a>
    <a class="fab insta" :href="instagramUrl" target="_blank" rel="noreferrer">
      <i class="pi pi-instagram" />
    </a>
  </div>
</template>

<script setup>
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "919999999999";
const instagramUrl =
  import.meta.env.VITE_INSTAGRAM_URL || "https://instagram.com/your_page";

const whatsappUrl = `https://wa.me/${whatsappNumber}`;
</script>

<style scoped>
.fab-wrap {
  position: fixed;
  right: 14px;
  bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  z-index: 60;
}

.fab {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  box-shadow: var(--shadow);
}

.whatsapp {
  background: #25d366;
}

.insta {
  background: linear-gradient(135deg, #f58529, #dd2a7b, #8134af);
}
</style>