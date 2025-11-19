package com.venky.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.venky.entity.Product;

public interface ProductRepo extends JpaRepository<Product, Integer>{

}
