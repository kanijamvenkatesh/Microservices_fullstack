// import axiosClient from "./axiosClient";



// export const createOrderApi = (data) =>
//   axiosClient.post("/order-service/orders/create", data);

// export const getAllOrdersApi = () =>
//   axiosClient.get("/order-service/orders/all");

// export const getOrderByIdApi = (id) =>
//   axiosClient.get(`/order-service/orders/findById/${id}`);

// export const createOrderFeignApi = (customerId, productId, req) =>
//   axiosClient.post(`/order-service/orders/create/${customerId}/${productId}`, req);
import axiosClient from "./axiosClient";

export const createOrderApi = (orderData) =>
  axiosClient.post("/order-service/orders/create", orderData);



export const getOrdersByCustomerApi = (customerId) =>
 axiosClient.get(`/order-service/orders/customer/${customerId}`);


