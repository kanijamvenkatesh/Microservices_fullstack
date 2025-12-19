import axiosClient from "./axiosClient";

// ✅ ADD CUSTOMER (Signup)
export const addCustomerApi = (data) =>
  axiosClient.post("/customer-service/customers/add", data);

// ✅ GET ALL CUSTOMERS
export const getAllCustomersApi = () =>
  axiosClient.get("/customer-service/customers/all");

// ✅ FIND CUSTOMER BY ID
export const getCustomerByIdApi = (id) =>
  axiosClient.get(`/customer-service/customers/${id}`);

// ✅ FIND CUSTOMER BY USERNAME (USED FOR LOGIN STEP 1)
export const getCustomerByUsernameApi = (username) =>
  axiosClient.get(`/customer-service/customers/findByUsername/${username}`);

// ✅ LOGIN WITH PASSWORD (NEW – REQUIRED)
export const loginCustomerWithPasswordApi = (username, password) =>
  axiosClient.post("/customer-service/customers/login", {
    username,
    password
  });
