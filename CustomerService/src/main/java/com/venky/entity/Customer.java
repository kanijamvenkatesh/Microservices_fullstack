package com.venky.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

import lombok.Data;

@Entity
@Data
	public class Customer {

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    Integer id;

	    String name;
	    String email;
	    String username;
	    String password;
	    String phone;
		public Customer orElseThrow(Object object) {
			// TODO Auto-generated method stub
			return null;
		}
	}
