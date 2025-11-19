package com.venky.service;

import java.util.List;
import com.venky.orderEntity.Orderr;

public interface OrderService {
    Orderr createOrder(Orderr order);
    List<Orderr> getAllOrders();
    Orderr findById(Integer id);
}
