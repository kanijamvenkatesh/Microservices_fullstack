package com.venky.repo; import java.util.Optional; 
import org.springframework.data.jpa.repository.JpaRepository;
import com.venky.entity.Customer;
public interface CustomerRepo extends JpaRepository<Customer, Integer> {
	Customer findByUsername(String username); 
}