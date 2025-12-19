package com.venky.productservice;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.venky.entity.Product;
import com.venky.repo.ProductRepo;

@Service
public class ProductServiceImplementation implements ProductService {

	@Autowired
	ProductRepo repo;
	
	@Override
	public Product save(Product p) {
		
		return repo.save(p);
	}

	@Override
	public List<Product> getAllProducts() {
		
		return repo.findAll();
	}

	@Override
	public Product findById(Integer id) {
		
		return repo.findById(id).orElse(null);
	}

	@Override
    public Product saveProduct(String name, Double price, MultipartFile image) throws Exception {
        Product p = new Product();
        p.setName(name);
        p.setPrice(price);

        if (image != null && !image.isEmpty()) {
            p.setImage(image.getBytes());
        }

        return repo.save(p);
    }

    @Override
    public Product getProduct(Integer id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public boolean deleteProduct(Integer id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id);
        return true;
    }

    @Override
    public Product updateProduct(Integer id, String name, Double price, MultipartFile image) throws Exception {
        Product p = repo.findById(id).orElse(null);
        if (p == null) return null;

        p.setName(name);
        p.setPrice(price);

        if (image != null && !image.isEmpty()) {
            p.setImage(image.getBytes());
        }

        return repo.save(p);
    }

	public Product getProductById(Integer id) {
	    return repo.findById(id).orElse(null);
	}

}
