package com.venky.customerservice;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.venky.entity.Customer;
import com.venky.repo.CustomerRepo;

@Service
public class CustomerServiceImplementation implements CustomerService {

    @Autowired
    private CustomerRepo repo;

    @Override
    public Customer save(Customer customer) {
        return repo.save(customer);
    }

    @Override
    public List<Customer> getAllCustomers() {
        return repo.findAll();
    }

    @Override
    public Customer getCustomerById(Integer id) {
        Customer customer = repo.findById(id).orElse(null);
        if (customer == null) {
            throw new RuntimeException("Customer not found with id: " + id);
        }
        return customer;
    }

    @Override
    public Customer getCustomerByUsername(String username) {
        Customer customer = repo.findByUsername(username);
        if (customer == null) {
            throw new RuntimeException("Customer not found with username: " + username);
        }
        return customer;
    }

    @Override
    public Customer findByUsername(String username) {
        Customer customer = repo.findByUsername(username);
        if (customer == null) {
            return null;
        }
        return customer;
    }


}
