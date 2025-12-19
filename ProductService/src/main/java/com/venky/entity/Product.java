package com.venky.entity;

import java.util.ArrayList;

import java.util.List;

//import com.venky.orderEntity.Orderr;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToMany;
import lombok.Data;

@Entity
@Data
public class Product {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	Integer id;
	String name;
	Double price;
	
	 @Lob
	    @Column(columnDefinition = "LONGBLOB")
	    private byte[] image;

	
//	 @OneToMany(mappedBy = "product", cascade = CascadeType.ALL)
//	    private List<Orderr> orders = new ArrayList<>();
}
