package com.venky.client;

import com.venky.CustomerDTO.CustomerDTO;
import com.venky.entity.Customer;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "customer-service")
public interface CustomerClient {

    @GetMapping("/customers/findById/{id}")
    CustomerDTO getCustomerById(@PathVariable("id") Integer id);

    @GetMapping("/customers/{id}")
    Customer findById(@PathVariable("id") Integer id);
}
