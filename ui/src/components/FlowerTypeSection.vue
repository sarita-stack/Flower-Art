<template>
  <section id="flower-type" class="card-shell type-section">
    <h2 class="section-title">Flower By Type</h2>
    <p class="section-subtitle">Order Your Favourite Flower Online</p>
    <div class="type-grid">
      <article v-for="item in items" :key="item.name" class="type-card">
        <img :src="item.image" :alt="item.name" />
        <div class="label">{{ item.name }}</div>
      </article>
    </div>
  </section>
</template>

<script setup>
const items = [
  { name: "Poola Jada", image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=80" },
  { name: "Flower Jewellery", image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=600&q=80" },
  { name: "Garlands", image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=600&q=80" },
  { name: "FreshFloralVeni", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80" },
  { name: "Floral Umbrella", image: "https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=600&q=80" },
  { name: "Pandiri", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80" },
  { name: "Aarthi Plate", image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=600&q=80" },
  { name: "Trey Decor", image: "https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80" },
];
</script>

<style scoped>
.type-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.8rem;
}

.type-card {
  text-align: center;
}

img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid #ececec;
}

.label {
  margin-top: 0.46rem;
  font-size: 0.9rem;
  font-weight: 600;
}

@media (max-width: 900px) {
  .type-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .type-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>