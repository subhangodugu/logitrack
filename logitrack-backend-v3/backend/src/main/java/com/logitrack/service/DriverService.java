package com.logitrack.service;

import com.logitrack.entity.Driver;
import com.logitrack.repository.DriverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

// ══════════════════════════════════════════════════════════════
//  SUMA & TRIVENI's Service — DriverService
// ══════════════════════════════════════════════════════════════
@Service
public class DriverService {

    @Autowired
    private DriverRepository driverRepository;

    // ── SUMA: addDriver() ─────────────────────────────────────────────────────
    public Driver addDriver(Driver driver) {
        return driverRepository.save(driver);
    }

    // ── SUMA: updateDriver() ──────────────────────────────────────────────────
    public Driver updateDriver(Long id, Driver updatedData) {
        Driver existing = driverRepository.findById(id).orElse(null);
        if (existing == null) return null;

        if (updatedData.getName() != null)          existing.setName(updatedData.getName());
        if (updatedData.getEmail() != null)         existing.setEmail(updatedData.getEmail());
        if (updatedData.getPhone() != null)         existing.setPhone(updatedData.getPhone());
        if (updatedData.getLicenseNumber() != null) existing.setLicenseNumber(updatedData.getLicenseNumber());
        if (updatedData.getVehicleType() != null)   existing.setVehicleType(updatedData.getVehicleType());

        return driverRepository.save(existing);
    }

    // ── TRIVENI: deleteDriver() ───────────────────────────────────────────────
    public void deleteDriver(Long id) {
        driverRepository.deleteById(id);
    }

    // ── TRIVENI: getDriverById() ──────────────────────────────────────────────
    public Driver getDriverById(Long id) {
        return driverRepository.findById(id).orElse(null);
    }

    // ── TRIVENI: getAllDrivers() ───────────────────────────────────────────────
    public List<Driver> getAllDrivers() {
        return driverRepository.findAll();
    }
}
