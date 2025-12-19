package com.venky.customerservice;

import java.util.List;
import com.venky.entity.Customer;

public interface CustomerService {

    Customer save(Customer customer);

    List<Customer> getAllCustomers();

    Customer getCustomerById(Integer id);

    Customer getCustomerByUsername(String username);

	Customer findByUsername(String username);
}
