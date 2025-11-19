package com.venky.service;

import java.util.List;

import com.venky.entity.Product;

public interface ProductService {

	Product save(Product p);

	List<Product> getAllProducts();

	Product findById(Integer id);

}
