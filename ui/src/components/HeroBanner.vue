<template>
  <section class="hero">
    <div class="hero-overlay" />
    <div class="hero-content">
      <p class="kicker">Signature Floral Artistry</p>
      <h1>Turning Celebrations Into Floral Masterpieces</h1>
      <p class="lead">
        Bespoke flower styling for weddings, pujas and milestone events. Designed with
        tradition, crafted with modern elegance.
      </p>

      <div class="hero-cta">
        <a href="#order-form" class="luxe-btn">Book Custom Design</a>
        <a :href="instagramUrl" target="_blank" rel="noreferrer" class="ghost-btn">View Instagram</a>
      </div>

      <div class="quotes">
        <span>"Where blooms become blessings"</span>
        <span>"Premium petals for precious moments"</span>
      </div>
    </div>
  </section>
</template>

<script setup>
const instagramUrl = import.meta.env.VITE_INSTAGRAM_URL || "https://instagram.com/your_page";
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 420px;
  border-radius: calc(var(--radius) + 4px);
  overflow: hidden;
  background-image:
    linear-gradient(108deg, rgba(34, 26, 20, 0.72), rgba(34, 26, 20, 0.26)),
    url("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1400&q=80");
  background-size: cover;
  background-position: center;
  box-shadow: var(--shadow);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 78% 18%, rgba(240, 206, 174, 0.34), transparent 40%);
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 620px;
  padding: 2rem;
  color: #fff9f3;
}

.kicker {
  margin: 0;
  text-transform: uppercase;
  font-size: 0.74rem;
  letter-spacing: 2.3px;
  color: #f2dac4;
}

h1 {
  margin: 0.35rem 0;
  font-size: clamp(2rem, 5vw, 3.6rem);
  line-height: 0.95;
}

.lead {
  margin: 0;
  color: #f4e4d2;
}

.hero-cta {
  margin-top: 1.2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.ghost-btn {
  border: 1px solid rgba(245, 226, 206, 0.8);
  border-radius: 999px;
  padding: 0.62rem 1rem;
  font-weight: 600;
}

.quotes {
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.quotes span {
  font-size: 0.8rem;
  border: 1px solid rgba(246, 231, 215, 0.45);
  border-radius: 999px;
  padding: 0.38rem 0.72rem;
}

@media (max-width: 860px) {
  .hero {
    min-height: 360px;
  }

  .hero-content {
    padding: 1.2rem;
  }
}
</style>