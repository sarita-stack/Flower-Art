<template>
  <main class="page-container admin-page">
    <div class="admin-head card-shell">
      <h1>Admin Dashboard</h1>
      <Button label="Logout" severity="secondary" @click="logout" />
    </div>

    <section class="card-shell">
      <h2>Categories</h2>
      <div class="admin-form-grid">
        <InputText v-model="categoryForm.name" placeholder="Category name" />
        <InputText v-model="categoryForm.imageUrl" placeholder="Image URL (optional)" />
        <Button :label="categoryForm.id ? 'Update Category' : 'Add Category'" @click="saveCategory" />
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Slug</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in categories" :key="item._id">
              <td>{{ item.name }}</td>
              <td>{{ item.slug }}</td>
              <td class="actions">
                <Button label="Edit" size="small" text @click="editCategory(item)" />
                <Button label="Delete" size="small" severity="danger" text @click="removeCategory(item._id)" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="card-shell">
      <h2>Products</h2>
      <div class="admin-form-grid product-grid-admin">
        <InputText v-model="productForm.name" placeholder="Product name" />
        <Dropdown
          v-model="productForm.category"
          :options="categories"
          option-label="name"
          option-value="_id"
          placeholder="Category"
        />
        <InputNumber v-model="productForm.price" :min="0" placeholder="Price" />
        <InputText v-model="productForm.imageUrl" placeholder="Image URL" />
        <InputText v-model="productForm.description" placeholder="Description" />
        <div class="check-row">
          <Checkbox v-model="productForm.isActive" :binary="true" input-id="active" />
          <label for="active">Active</label>
        </div>
        <Button :label="productForm.id ? 'Update Product' : 'Add Product'" @click="saveProduct" />
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in products" :key="item._id">
              <td>{{ item.name }}</td>
              <td>{{ item.category?.name }}</td>
              <td>Rs. {{ item.price }}</td>
              <td>{{ item.isActive ? 'Active' : 'Hidden' }}</td>
              <td class="actions">
                <Button label="Edit" size="small" text @click="editProduct(item)" />
                <Button label="Delete" size="small" severity="danger" text @click="removeProduct(item._id)" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="card-shell">
      <h2>Orders</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Phone</th>
              <th>Event Date</th>
              <th>Category</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in orders" :key="item._id">
              <td>{{ item.customerName }}</td>
              <td>{{ item.phone }}</td>
              <td>{{ formatDate(item.eventDate) }}</td>
              <td>{{ item.category }}</td>
              <td>
                <Dropdown
                  :model-value="item.status"
                  :options="orderStatuses"
                  @update:model-value="(value) => changeOrderStatus(item._id, value)"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <Toast />
  </main>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import Button from "primevue/button";
import Checkbox from "primevue/checkbox";
import Dropdown from "primevue/dropdown";
import InputNumber from "primevue/inputnumber";
import InputText from "primevue/inputtext";
import Toast from "primevue/toast";
import { useToast } from "primevue/usetoast";
import { setAdminHeader } from "../services/api";
import {
  createAdminCategory,
  createAdminProduct,
  deleteAdminCategory,
  deleteAdminProduct,
  fetchAdminOrders,
  fetchAdminProducts,
  fetchCategories,
  updateAdminCategory,
  updateAdminOrderStatus,
  updateAdminProduct,
} from "../services/flower.service";

const toast = useToast();
const router = useRouter();

const categories = ref([]);
const products = ref([]);
const orders = ref([]);
const orderStatuses = ["new", "in-progress", "completed", "cancelled"];

const categoryForm = reactive({
  id: "",
  name: "",
  imageUrl: "",
});

const productForm = reactive({
  id: "",
  name: "",
  description: "",
  category: "",
  price: null,
  imageUrl: "",
  isActive: true,
});

const resetCategoryForm = () => {
  categoryForm.id = "";
  categoryForm.name = "";
  categoryForm.imageUrl = "";
};

const resetProductForm = () => {
  productForm.id = "";
  productForm.name = "";
  productForm.description = "";
  productForm.category = "";
  productForm.price = null;
  productForm.imageUrl = "";
  productForm.isActive = true;
};

const loadData = async () => {
  const [categoryData, productData, orderData] = await Promise.all([
    fetchCategories(),
    fetchAdminProducts(),
    fetchAdminOrders(),
  ]);

  categories.value = categoryData;
  products.value = productData;
  orders.value = orderData;
};

const saveCategory = async () => {
  if (!categoryForm.name) {
    toast.add({ severity: "warn", summary: "Required", detail: "Category name required", life: 2400 });
    return;
  }

  if (categoryForm.id) {
    await updateAdminCategory(categoryForm.id, {
      name: categoryForm.name,
      imageUrl: categoryForm.imageUrl,
    });
  } else {
    await createAdminCategory({
      name: categoryForm.name,
      imageUrl: categoryForm.imageUrl,
    });
  }

  resetCategoryForm();
  await loadData();
};

const editCategory = (item) => {
  categoryForm.id = item._id;
  categoryForm.name = item.name;
  categoryForm.imageUrl = item.imageUrl || "";
};

const removeCategory = async (id) => {
  await deleteAdminCategory(id);
  await loadData();
};

const saveProduct = async () => {
  if (!productForm.name || !productForm.category || productForm.price === null) {
    toast.add({ severity: "warn", summary: "Required", detail: "Fill name, category and price", life: 2400 });
    return;
  }

  const payload = {
    name: productForm.name,
    description: productForm.description,
    category: productForm.category,
    price: productForm.price,
    imageUrl: productForm.imageUrl,
    isActive: productForm.isActive,
  };

  if (productForm.id) {
    await updateAdminProduct(productForm.id, payload);
  } else {
    await createAdminProduct(payload);
  }

  resetProductForm();
  await loadData();
};

const editProduct = (item) => {
  productForm.id = item._id;
  productForm.name = item.name;
  productForm.description = item.description || "";
  productForm.category = item.category?._id || "";
  productForm.price = item.price;
  productForm.imageUrl = item.imageUrl || "";
  productForm.isActive = item.isActive;
};

const removeProduct = async (id) => {
  await deleteAdminProduct(id);
  await loadData();
};

const changeOrderStatus = async (id, status) => {
  await updateAdminOrderStatus(id, status);
  await loadData();
};

const formatDate = (value) => new Date(value).toLocaleDateString();

const logout = () => {
  localStorage.removeItem("flower_admin_key");
  setAdminHeader("");
  router.push({ name: "admin-login" });
};

onMounted(async () => {
  const key = localStorage.getItem("flower_admin_key");
  if (!key) {
    router.push({ name: "admin-login" });
    return;
  }

  setAdminHeader(key);

  try {
    await loadData();
  } catch (error) {
    toast.add({
      severity: "error",
      summary: "Auth failed",
      detail: error.response?.data?.message || "Invalid admin key",
      life: 2800,
    });
    logout();
  }
});
</script>

<style scoped>
.admin-page {
  display: grid;
  gap: 1rem;
}

.admin-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.admin-form-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
  margin-bottom: 0.8rem;
}

.product-grid-admin {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.check-row {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border-bottom: 1px solid #efdfd3;
  text-align: left;
  padding: 0.6rem;
  font-size: 0.92rem;
}

.actions {
  white-space: nowrap;
}

@media (max-width: 960px) {
  .admin-form-grid,
  .product-grid-admin {
    grid-template-columns: 1fr;
  }
}
</style>