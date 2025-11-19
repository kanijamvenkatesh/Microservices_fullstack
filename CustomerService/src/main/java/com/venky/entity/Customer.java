package com.venky.entity;

import java.util.ArrayList;

import java.util.List;
//import com.venky.orderEntity.Orderr;

import jakarta.annotation.sql.DataSourceDefinition;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.Data;

@Entity
@Data
public class Customer {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	Integer id;
	String name;
	String email;
//	 @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
//	    private List<Orderr> orders = new ArrayList<>();
}
