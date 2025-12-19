package com.venky.orderservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.boot.autoconfigure.domain.EntityScan;

@SpringBootApplication
@EnableDiscoveryClient

@EnableFeignClients(basePackages = "com.venky.client")

@ComponentScan(basePackages = {
        "com.venky.orderservice",
        "com.venky.service",          // <-- ADD THIS (IMPORTANT)
        "com.venky.orderrepo",
        "com.venky.orderdto",
        "com.venky.orderEntity",
        "com.venky.client"
})


@EnableJpaRepositories(basePackages = "com.venky.orderrepo")

@EntityScan(basePackages = "com.venky.orderEntity")
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}


