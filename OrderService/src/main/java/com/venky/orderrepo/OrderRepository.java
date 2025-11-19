package com.venky.orderrepo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.venky.orderEntity.Orderr;

@Repository
public interface OrderRepository extends JpaRepository<Orderr, Integer> {
}
