package com.venky.productservice;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.venky.entity.Product;

public interface ProductService {

	Product save(Product p);

	List<Product> getAllProducts();

	Product findById(Integer id);

	Product saveProduct(String name, Double price, MultipartFile image) throws Exception;
	
    Product getProduct(Integer id);
    
    boolean deleteProduct(Integer id);
    
    Product updateProduct(Integer id, String name, Double price, MultipartFile image) throws Exception;


	Product getProductById(Integer productId);
}
