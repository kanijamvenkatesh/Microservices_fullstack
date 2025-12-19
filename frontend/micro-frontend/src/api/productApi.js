import axiosClient from "./axiosClient";

// ADD PRODUCT (Admin Panel)
export const addProductApi = (formData) =>
  axiosClient.post("/product-service/products/add", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });

// GET ALL PRODUCTS
export const getAllProductsApi = () =>
  axiosClient.get("/product-service/products/all");

// GET PRODUCT BY ID
export const getProductByIdApi = (id) =>
  axiosClient.get(`/product-service/products/findById/${id}`);
