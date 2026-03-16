package com.logitrack.controller;

import com.logitrack.entity.Driver;
import com.logitrack.service.DriverService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

// ══════════════════════════════════════════════════════════════
//  SUMA & TRIVENI's Controller — DriverController
//  addDriver, updateDriver, deleteDriver, getDriverById, getAllDrivers
// ══════════════════════════════════════════════════════════════
@RestController
@RequestMapping("/api/driver")
public class DriverController {

    @Autowired
    private DriverService driverService;

    // ── SUMA: addDriver() ─────────────────────────────────────────────────────
    // POST /api/driver/add
    // Body: { "name":"Ravi", "email":"ravi@gmail.com", "phone":"9876543210",
    //         "licenseNumber":"AP1234", "vehicleType":"Truck" }
    @PostMapping("/add")
    public Driver addDriver(@RequestBody Driver driver) {
        return driverService.addDriver(driver);
    }

    // ── SUMA: updateDriver() ──────────────────────────────────────────────────
    // PUT /api/driver/update/{id}
    @PutMapping("/update/{id}")
    public Driver updateDriver(@PathVariable Long id, @RequestBody Driver driver) {
        return driverService.updateDriver(id, driver);
    }

    // ── TRIVENI: deleteDriver() ───────────────────────────────────────────────
    // DELETE /api/driver/delete/{id}
    @DeleteMapping("/delete/{id}")
    public Map<String, String> deleteDriver(@PathVariable Long id) {
        driverService.deleteDriver(id);
        return Map.of("message", "Driver #" + id + " deleted successfully");
    }

    // ── TRIVENI: getDriverById() ──────────────────────────────────────────────
    // GET /api/driver/{id}
    @GetMapping("/{id}")
    public Driver getDriverById(@PathVariable Long id) {
        return driverService.getDriverById(id);
    }

    // ── TRIVENI: getAllDrivers() ───────────────────────────────────────────────
    // GET /api/driver/all
    @GetMapping("/all")
    public List<Driver> getAllDrivers() {
        return driverService.getAllDrivers();
    }
}
