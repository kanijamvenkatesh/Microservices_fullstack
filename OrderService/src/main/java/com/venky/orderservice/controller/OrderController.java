package com.venky.orderservice.controller;
import com.venky.orderdto.OrderCreateRequest;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.venky.orderEntity.Orderr;
import com.venky.orderdto.OrderResponse;
import com.venky.service.OrderService;

// Feign Clients
import com.venky.client.CustomerClient;
import com.venky.client.ProductClient;

// DTOs
import com.venky.CustomerDTO.CustomerDTO;
import com.venky.ProductDTO.ProductDTO;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private CustomerClient customerClient;

    @Autowired
    private ProductClient productClient;

    @GetMapping("/test")
    public String test() {
        return "Order service is running";
    }

    @GetMapping("/all")
    public List<OrderResponse> getAllOrders() {
        return orderService.getAllOrders();
    }


    @GetMapping("/findById/{id}")
    public Orderr findById(@PathVariable Integer id) {
        return orderService.findById(id);
    }

//    @PostMapping("/create/{customerId}/{productId}")
//    public Orderr createOrderFeign(
//            @PathVariable Integer customerId,
//            @PathVariable Integer productId,
//            @RequestBody OrderRequest request) {
//
//        CustomerDTO customer = customerClient.getCustomerById(customerId);
//        ProductDTO product = productClient.getProductById(productId);
//
//        Orderr order = new Orderr();
//        order.setCustomerId(customer.getId());
//        order.setProductId(product.getId());
//        order.setProductName(product.getName());
//        order.setQuantity(request.getQuantity());
//        order.setPrice(request.getPrice());
//
//        return orderService.createOrder(order);
//    }
    @GetMapping("/customer/{customerId}")
    public List<OrderResponse> getOrdersByCustomer(@PathVariable Integer customerId) {
        return orderService.getOrdersByCustomerId(customerId);
    }

    @PostMapping("/create")
    public String createOrder(@RequestBody OrderCreateRequest request) {

        if (request.getCustomerId() == null || request.getItems() == null) {
            throw new RuntimeException("Invalid order request");
        }

        for (OrderCreateRequest.OrderItem item : request.getItems()) {

            ProductDTO product = productClient.getProductById(item.getProductId());

            Orderr order = new Orderr();
            order.setCustomerId(request.getCustomerId());
            order.setProductId(item.getProductId());
            order.setProductName(product.getName());
            order.setQuantity(item.getQuantity());
            order.setPrice(item.getPrice());

            orderService.createOrder(order);
        }

        return "Order placed successfully";
    }
    

    // Request Body Class
    public static class OrderRequest {
        private Integer quantity;
        private Double price;

        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }

        public Double getPrice() { return price; }
        public void setPrice(Double price) { this.price = price; }
    }
}

