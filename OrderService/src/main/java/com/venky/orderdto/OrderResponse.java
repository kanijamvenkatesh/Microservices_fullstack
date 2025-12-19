package com.venky.orderdto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponse {

    private Integer orderId;
    private String productName;
    private Integer quantity;
    private Double price;

    private Integer productId;
    private Integer customerId;
}
