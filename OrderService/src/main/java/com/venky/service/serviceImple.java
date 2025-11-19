package com.venky.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.venky.orderEntity.Orderr;
import com.venky.orderrepo.OrderRepository;

@Service
public class serviceImple implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public Orderr createOrder(Orderr order) {
        return orderRepository.save(order);
    }

    @Override
    public List<Orderr> getAllOrders() {
        return orderRepository.findAll();
    }
    @Override
    public Orderr findById(Integer id) {
        return orderRepository.findById(id).orElse(null);
    }

 
}
