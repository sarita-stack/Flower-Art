<template>
  <main class="page-container">
    <section class="card-shell contact-card">
      <p class="kicker">Get In Touch</p>
      <h1>Contact Flower Art Studio</h1>
      <p class="intro">
        Book your floral styling for weddings, housewarming, naming ceremony and festive
        events.
      </p>
      <div class="info-grid">
        <article>
          <h3>Phone / WhatsApp</h3>
          <p>+91 99999 99999</p>
        </article>
        <article>
          <h3>Instagram</h3>
          <a :href="instagramUrl" target="_blank" rel="noreferrer">@your_page</a>
        </article>
        <article>
          <h3>Location</h3>
          <p>Your City, India</p>
        </article>
        <article>
          <h3>Working Hours</h3>
          <p>Everyday: 8:00 AM - 9:00 PM</p>
        </article>
      </div>
    </section>
  </main>
</template>

<script setup>
const instagramUrl = import.meta.env.VITE_INSTAGRAM_URL || "https://instagram.com/your_page";
</script>

<style scoped>
.contact-card {
  padding: 1.4rem;
}

.kicker {
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--accent);
  font-size: 0.75rem;
}

h1 {
  margin: 0.28rem 0;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
}

.intro {
  margin: 0;
  color: var(--text-soft);
}

.info-grid {
  margin-top: 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.8rem;
}

article {
  background: var(--surface-2);
  padding: 0.88rem;
  border-radius: 12px;
  border: 1px solid var(--line);
}

h3 {
  margin: 0 0 0.2rem;
}

p,
a {
  margin: 0;
  color: var(--text-soft);
}
</style>