<template>
  <section id="order-form" class="card-shell order-shell">
    <h2 class="section-title">Place Custom Flower Order</h2>
    <p class="section-subtitle">Share your requirement. We will call and confirm design + pricing.</p>

    <form class="form-grid" @submit.prevent="submitForm">
      <div class="field">
        <label>Name</label>
        <InputText v-model="form.customerName" placeholder="Your name" />
      </div>
      <div class="field">
        <label>Phone</label>
        <InputText v-model="form.phone" placeholder="Phone number" />
      </div>
      <div class="field">
        <label>Event Date</label>
        <Calendar v-model="form.eventDate" date-format="dd/mm/yy" show-icon />
      </div>
      <div class="field">
        <label>Category</label>
        <Dropdown
          v-model="form.category"
          :options="categoryOptions"
          option-label="name"
          option-value="name"
          placeholder="Select category"
        />
      </div>
      <div class="field">
        <label>Product Name (optional)</label>
        <InputText v-model="form.product" placeholder="Example: Poola jada bridal" />
      </div>
      <div class="field">
        <label>Budget (optional)</label>
        <InputNumber v-model="form.budget" mode="decimal" :min="0" />
      </div>
      <div class="field full">
        <label>Requirement Details</label>
        <Textarea
          v-model="form.message"
          auto-resize
          rows="4"
          placeholder="Share quantity, colors, delivery slot"
        />
      </div>
      <Button type="submit" label="Submit Order" :loading="loading" class="submit" />
    </form>
  </section>
</template>

<script setup>
import { reactive } from "vue";
import Button from "primevue/button";
import Calendar from "primevue/calendar";
import Dropdown from "primevue/dropdown";
import InputNumber from "primevue/inputnumber";
import InputText from "primevue/inputtext";
import Textarea from "primevue/textarea";

defineProps({
  categoryOptions: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["submit"]);

const form = reactive({
  customerName: "",
  phone: "",
  eventDate: null,
  category: "",
  product: "",
  budget: null,
  message: "",
});

const reset = () => {
  form.customerName = "";
  form.phone = "";
  form.eventDate = null;
  form.category = "";
  form.product = "";
  form.budget = null;
  form.message = "";
};

const submitForm = () => {
  emit("submit", { ...form, eventDate: form.eventDate ? new Date(form.eventDate).toISOString() : null }, reset);
};
</script>

<style scoped>
.order-shell {
  border: 1px solid #ececec;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #5f5f5f;
}

.full {
  grid-column: 1 / -1;
}

.submit {
  justify-self: start;
}

@media (max-width: 760px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>