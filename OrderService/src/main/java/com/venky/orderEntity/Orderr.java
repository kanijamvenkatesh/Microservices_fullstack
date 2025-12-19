package com.venky.orderEntity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "orderr")   // optional but good practice
public class Orderr {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "product_name")
    private String productName;

    @Column(name = "quantity")
    private Integer quantity;

    @Column(name = "price")
    private Double price;

    @Column(name = "customer_id")
    private Integer customerId;

    @Column(name = "product_id")
    private Integer productId;
}
