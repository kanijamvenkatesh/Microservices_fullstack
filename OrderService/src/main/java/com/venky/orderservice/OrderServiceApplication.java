package com.venky.orderservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.boot.autoconfigure.domain.EntityScan;
@EnableFeignClients(basePackages = "com.venky.client") 
@SpringBootApplication
@EnableDiscoveryClient
@ComponentScan(basePackages = "com.venky")
@EnableJpaRepositories(basePackages = "com.venky.orderrepo")
@EntityScan(basePackages = "com.venky.orderEntity")
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}
