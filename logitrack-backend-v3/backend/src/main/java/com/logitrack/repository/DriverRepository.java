package com.logitrack.repository;

import com.logitrack.entity.Driver;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// ══════════════════════════════════════════════════════════════
//  SUMA & TRIVENI's Repository — DriverRepository
// ══════════════════════════════════════════════════════════════
@Repository
public interface DriverRepository extends JpaRepository<Driver, Long> {
    // addDriver()     → driverRepository.save(driver)
    // updateDriver()  → driverRepository.save(updatedDriver)
    // deleteDriver()  → driverRepository.deleteById(id)
    // getDriverById() → driverRepository.findById(id)
    // getAllDrivers()  → driverRepository.findAll()

    boolean existsByEmail(String email);
}
