<template>
  <section id="flower-occasion" class="occasion-section card-shell">
    <h2 class="section-title">Flower by Occasion</h2>
    <div class="occasion-grid">
      <article class="occasion-card">
        <img src="https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=1200&q=80" alt="Birthday Flowers" />
        <div class="meta">
          <h3>Birthday Flowers</h3>
          <span>View All</span>
        </div>
      </article>
      <article class="occasion-card">
        <img src="https://images.unsplash.com/photo-1470509037663-253afd7f0f51?auto=format&fit=crop&w=1200&q=80" alt="Anniversary Flowers" />
        <div class="meta">
          <h3>Anniversary Flowers</h3>
          <span>View All</span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.occasion-section {
  background: #fff;
}

.occasion-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
}

.occasion-card {
  border: 1px solid #ebebeb;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}

img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
}

.meta {
  padding: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

h3 {
  margin: 0;
  font-size: 1.15rem;
}

span {
  font-size: 0.83rem;
  color: #666;
}

@media (max-width: 760px) {
  .occasion-grid {
    grid-template-columns: 1fr;
  }
}
</style>