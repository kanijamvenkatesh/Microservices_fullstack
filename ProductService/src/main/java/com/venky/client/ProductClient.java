package com.venky.client;

import com.venky.ProductDTO.ProductDTO;
import com.venky.entity.Product;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "product-service")
public interface ProductClient {
    @GetMapping("/products/findById/{id}")
    ProductDTO getProductById(@PathVariable("id") Integer id);

    @GetMapping("/products/findById/{id}")
    Product findById(@PathVariable("id") Integer id);
}
