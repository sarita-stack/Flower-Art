<template>
  <section id="fresh-flowers" class="fresh-wrap card-shell">
    <h1 class="title">Fresh Flowers Online</h1>
    <ul class="strip">
      <li v-for="item in categories" :key="item._id">
        <button
          type="button"
          class="card"
          :class="{ active: selectedCategoryId === item._id }"
          @click="$emit('select', item._id)"
        >
          <span class="media"><img :src="item.imageUrl || fallbackImage" :alt="item.name" /></span>
          <span class="name">{{ item.name }}</span>
        </button>
      </li>
    </ul>
  </section>
</template>

<script setup>
defineProps({
  categories: {
    type: Array,
    default: () => [],
  },
  selectedCategoryId: {
    type: String,
    default: "",
  },
});

defineEmits(["select"]);

const fallbackImage =
  "https://images.unsplash.com/photo-1518709766631-a6a7f45921c2?auto=format&fit=crop&w=1000&q=80";
</script>

<style scoped>
.title {
  margin: 0 0 0.7rem;
  font-size: clamp(1.7rem, 3vw, 2.2rem);
}

.strip {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
  gap: 0.75rem;
}

.card {
  width: 100%;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
  padding: 0;
}

.media {
  display: block;
  border-radius: 14px;
  overflow: hidden;
  border: 2px solid transparent;
}

.card.active .media {
  border-color: #6d3f24;
}

img {
  width: 100%;
  height: 105px;
  object-fit: cover;
  display: block;
}

.name {
  display: block;
  margin-top: 0.38rem;
  font-size: 0.84rem;
  font-weight: 600;
}
</style>