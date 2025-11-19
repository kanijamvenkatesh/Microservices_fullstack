package com.venky.orderservice.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.venky.orderEntity.Orderr;
import com.venky.service.OrderService;
import com.venky.client.CustomerClient;
import com.venky.client.ProductClient;
import com.venky.CustomerDTO.CustomerDTO;
import com.venky.ProductDTO.ProductDTO;

@RestController
@RequestMapping("/order")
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
    public List<Orderr> getAllOrders() {
        return orderService.getAllOrders();
    }

    @PostMapping("/create")
    public Orderr createOrder(@RequestBody Orderr order) {
        return orderService.createOrder(order);
    }
    @GetMapping("/findById/{id}")
    public Orderr findById(@PathVariable Integer id) {
        return orderService.findById(id);
    }


    @PostMapping("/create/{customerId}/{productId}")
    public Orderr createOrderFeign(@PathVariable Integer customerId,
                                   @PathVariable Integer productId,
                                   @RequestBody OrderRequest request) {

        CustomerDTO customer = customerClient.getCustomerById(customerId);
        ProductDTO product = productClient.getProductById(productId);

        Orderr order = new Orderr();
        order.setCustomerId(customer.getId());
        order.setProductId(product.getId());
        order.setProductName(product.getName());
        order.setQuantity(request.getQuantity());
        order.setPrice(request.getPrice());

        return orderService.createOrder(order);
    }

public static class OrderRequest {
    private Integer quantity;
    private Double price;

    public Integer getQuantity(){
    	return quantity; 
    	}
    public void setQuantity(Integer quantity) { 
    	this.quantity = quantity;
    	}

    public Double getPrice() { 
    	return price;
    	}
    public void setPrice(Double price) {
    	this.price = price;
    	}
}}
