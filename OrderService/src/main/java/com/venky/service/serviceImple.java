package com.venky.service;



import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.venky.client.CustomerClient;
import com.venky.client.ProductClient;

import com.venky.orderEntity.Orderr;
import com.venky.orderdto.OrderResponse;
import com.venky.orderrepo.OrderRepository;

@Service
public class serviceImple implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductClient productClient;

    @Autowired
    private CustomerClient customerClient;

    @Override
    public Orderr createOrder(Orderr order) {
        return orderRepository.save(order);
    }

    @Override
    public Orderr findById(Integer id) {
        return orderRepository.findById(id).orElse(null);
    }

    

    
@Override
public List<OrderResponse> getOrdersByCustomerId(Integer customerId) {

    List<Orderr> orders = orderRepository.findByCustomerId(customerId);

    return orders.stream().map(o ->
        new OrderResponse(
            o.getId(),
            o.getProductName(),
            o.getQuantity(),
            o.getPrice(),
            o.getProductId(),
            o.getCustomerId()
        )
    ).collect(Collectors.toList());
}

@Override
public List<OrderResponse> getAllOrders() {

    List<Orderr> orders = orderRepository.findAll();

    return orders.stream().map(o ->
        new OrderResponse(
            o.getId(),
            o.getProductName(),
            o.getQuantity(),
            o.getPrice(),
            o.getProductId(),
            o.getCustomerId()
        )
    ).toList();
}

}


