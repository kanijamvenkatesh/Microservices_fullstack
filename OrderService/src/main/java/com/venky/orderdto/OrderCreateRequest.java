package com.venky.orderdto;

import java.util.List;
import lombok.Data;

@Data
public class OrderCreateRequest {

    private Integer customerId;
    private List<OrderItem> items;

    @Data
    public static class OrderItem {
        private Integer productId;
        private Integer quantity;
        private Double price;
    }
}
