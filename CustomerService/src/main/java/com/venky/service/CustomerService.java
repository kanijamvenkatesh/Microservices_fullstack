package com.venky.service;

import java.util.List;

import com.venky.entity.Customer;

public interface CustomerService {

	Customer save(Customer c);

	List<Customer> getAllCustomers();

	Customer findById(Integer id);

}
