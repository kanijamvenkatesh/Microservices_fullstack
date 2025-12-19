package com.venky.service;

import java.util.List;
import com.venky.orderdto.OrderResponse;
import com.venky.orderEntity.Orderr;

public interface OrderService {

    Orderr createOrder(Orderr order);

    Orderr findById(Integer id);

    // IMPORTANT: return type MUST BE List<OrderResponse>
    List<OrderResponse> getAllOrders();


	List<OrderResponse> getOrdersByCustomerId(Integer customerId);
}
