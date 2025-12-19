package com.venky.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.venky.entity.Product;
import com.venky.productservice.ProductService;

@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductService ps;

    // ADD PRODUCT
    @PostMapping("/add")
    public ResponseEntity<?> addProduct(
            @RequestParam String name,
            @RequestParam Double price,
            @RequestParam("image") MultipartFile image) {

        try {
            Product saved = ps.saveProduct(name, price, image);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    // GET ALL
    @GetMapping("/all")
    public List<Product> getAll() {
        return ps.getAllProducts();
    }

    // GET BY ID
    @GetMapping("/findById/{id}")
    public Product findById(@PathVariable Integer id) {
        return ps.findById(id);
    }

    // DELETE PRODUCT
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Integer id) {
        try {
            boolean deleted = ps.deleteProduct(id);
            if (deleted) return ResponseEntity.ok("Product deleted successfully!");
            else return ResponseEntity.status(404).body("Product not found!");
        } catch (Exception e) {
            return ResponseEntity.status(500).body(e.getMessage());
        }
    }

    // UPDATE PRODUCT
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateProduct(
            @PathVariable Integer id,
            @RequestParam String name,
            @RequestParam Double price,
            @RequestParam(required = false, value = "image") MultipartFile image) {

        try {
            Product updated = ps.updateProduct(id, name, price, image);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(e.getMessage());
        }
    }
}



