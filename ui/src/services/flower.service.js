import api from "./api";

export const fetchCategories = async () => {
  const { data } = await api.get("/categories");
  return data;
};

export const fetchProducts = async (categoryId = "") => {
  const { data } = await api.get("/products", {
    params: categoryId ? { category: categoryId } : {},
  });
  return data;
};

export const createOrder = async (payload) => {
  const { data } = await api.post("/orders", payload);
  return data;
};

export const fetchAdminProducts = async () => {
  const { data } = await api.get("/admin/products");
  return data;
};

export const createAdminProduct = async (payload) => {
  const { data } = await api.post("/admin/products", payload);
  return data;
};

export const updateAdminProduct = async (id, payload) => {
  const { data } = await api.put(`/admin/products/${id}`, payload);
  return data;
};

export const deleteAdminProduct = async (id) => {
  const { data } = await api.delete(`/admin/products/${id}`);
  return data;
};

export const createAdminCategory = async (payload) => {
  const { data } = await api.post("/admin/categories", payload);
  return data;
};

export const updateAdminCategory = async (id, payload) => {
  const { data } = await api.put(`/admin/categories/${id}`, payload);
  return data;
};

export const deleteAdminCategory = async (id) => {
  const { data } = await api.delete(`/admin/categories/${id}`);
  return data;
};

export const fetchAdminOrders = async () => {
  const { data } = await api.get("/admin/orders");
  return data;
};

export const updateAdminOrderStatus = async (id, status) => {
  const { data } = await api.patch(`/admin/orders/${id}/status`, { status });
  return data;
};