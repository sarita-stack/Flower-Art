<template>
  <main class="page-container home-page">
    <CategoryStrip
      :categories="categories"
      :selected-category-id="selectedCategory"
      @select="handleSelectCategory"
    />

    <OccasionSection class="section-gap" />
    <FlowerTypeSection class="section-gap" />

    <section class="section-gap split-grid order-products">
      <CustomOrderForm
        :category-options="categories"
        :loading="orderSubmitting"
        @submit="handleSubmitOrder"
      />
      <div class="card-shell">
        <ProductGallery :products="products" />
      </div>
    </section>

    <Toast />
  </main>
</template>

<script setup>
import { onMounted, ref } from "vue";
import Toast from "primevue/toast";
import { useToast } from "primevue/usetoast";
import CategoryStrip from "../components/CategoryStrip.vue";
import ProductGallery from "../components/ProductGallery.vue";
import CustomOrderForm from "../components/CustomOrderForm.vue";
import OccasionSection from "../components/OccasionSection.vue";
import FlowerTypeSection from "../components/FlowerTypeSection.vue";
import { createOrder, fetchCategories, fetchProducts } from "../services/flower.service";

const toast = useToast();

const categories = ref([]);
const selectedCategory = ref("");
const products = ref([]);
const orderSubmitting = ref(false);

const loadCategories = async () => {
  categories.value = await fetchCategories();
  if (categories.value.length && !selectedCategory.value) {
    selectedCategory.value = categories.value[0]._id;
  }
};

const loadProducts = async () => {
  products.value = await fetchProducts(selectedCategory.value);
};

const handleSelectCategory = async (id) => {
  selectedCategory.value = id;
  await loadProducts();
};

const handleSubmitOrder = async (payload, reset) => {
  if (!payload.customerName || !payload.phone || !payload.eventDate || !payload.category) {
    toast.add({ severity: "warn", summary: "Required", detail: "Please fill all mandatory fields.", life: 2500 });
    return;
  }

  try {
    orderSubmitting.value = true;
    await createOrder(payload);
    toast.add({ severity: "success", summary: "Order Sent", detail: "We will contact you shortly.", life: 2500 });
    reset();
  } catch (error) {
    toast.add({
      severity: "error",
      summary: "Failed",
      detail: error.response?.data?.message || "Unable to submit order.",
      life: 2600,
    });
  } finally {
    orderSubmitting.value = false;
  }
};

onMounted(async () => {
  await loadCategories();
  await loadProducts();
});
</script>

<style scoped>
.section-gap {
  margin-top: 1rem;
}

.order-products {
  align-items: start;
}

@media (max-width: 980px) {
  .order-products {
    grid-template-columns: 1fr;
  }
}
</style>