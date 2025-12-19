package com.venky.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.venky.customerservice.CustomerService;
import com.venky.entity.Customer;

@RestController
@RequestMapping("/customers")
public class CustomerController {

	@Autowired
	CustomerService cs;

    @GetMapping("/test")
    public String test() {
        return "Customer Service is working  and protected by JWT!";
    }

	@PostMapping("/add")
	public Customer add(@RequestBody Customer c) {
		return cs.save(c);
	}
	
	@GetMapping("/all")
	public List<Customer> getAll(){
		return cs.getAllCustomers();
	}
	@GetMapping("/{id}")
	public Customer getById(@PathVariable Integer id) {
	    return cs.getCustomerById(id);
	}

	
	@GetMapping("/findByUsername/{username}")
	public Customer getByUsername(@PathVariable String username) {
	    return cs.findByUsername(username);
	}

}
