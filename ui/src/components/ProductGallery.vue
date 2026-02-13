<template>
  <section id="best-sellers" class="best-wrap">
    <div class="head-row">
      <h2>Our Best Selling Flowers</h2>
      <span>Top Selections for Every Occasion</span>
    </div>

    <div v-if="products.length" class="product-grid">
      <article v-for="item in products" :key="item._id" class="product-card">
        <img :src="item.imageUrl || fallbackImage" :alt="item.name" />
        <h3>{{ item.name }}</h3>
        <div class="price-row">
          <span class="price">Rs. {{ item.price }}</span>
          <span class="list">Rs. {{ Math.round(item.price * 1.2) }}</span>
          <span class="off">20% OFF</span>
        </div>
        <div class="meta-row">
          <span class="rating">? 4.8</span>
          <span class="delivery">Earliest Delivery: In 3 hours</span>
        </div>
      </article>
    </div>

    <div v-else class="empty">No products yet in this category.</div>
  </section>
</template>

<script setup>
defineProps({
  products: {
    type: Array,
    default: () => [],
  },
});

const fallbackImage =
  "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1000&q=80";
</script>

<style scoped>
.best-wrap {
  background: #fff;
}

.head-row h2 {
  margin: 0;
  font-size: clamp(1.55rem, 2.4vw, 2rem);
}

.head-row span {
  color: #767676;
  font-size: 0.88rem;
}

.product-grid {
  margin-top: 0.7rem;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.8rem;
}

.product-card {
  background: #fff;
  border: 1px solid #ececec;
  border-radius: 12px;
  padding: 0.56rem;
}

img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 10px;
}

h3 {
  margin: 0.55rem 0 0;
  font-size: 1rem;
  line-height: 1.25;
  min-height: 40px;
  font-family: "Manrope", sans-serif;
}

.price-row {
  margin-top: 0.4rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.83rem;
}

.price {
  font-weight: 700;
}

.list {
  color: #767676;
  text-decoration: line-through;
}

.off {
  color: #0f8a2f;
  font-weight: 700;
}

.meta-row {
  margin-top: 0.42rem;
  display: flex;
  justify-content: space-between;
  gap: 0.4rem;
  font-size: 0.75rem;
  color: #666;
}

.rating {
  color: #111;
  font-weight: 700;
}

.delivery {
  text-align: right;
}

.empty {
  margin-top: 0.7rem;
  color: #666;
}
</style>