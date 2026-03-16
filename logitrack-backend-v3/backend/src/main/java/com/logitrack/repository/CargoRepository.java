package com.logitrack.repository;

import com.logitrack.entity.Cargo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CargoRepository extends JpaRepository<Cargo, Long> {
    List<Cargo> findByDriverId(Long driverId);
    List<Cargo> findByCustomerEmail(String email);
    List<Cargo> findByStatus(String status);
}
