package com.logitrack.controller;

import com.logitrack.entity.Cargo;
import com.logitrack.entity.Driver;
import com.logitrack.repository.DriverRepository;
import com.logitrack.service.CargoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

// ══════════════════════════════════════════════════════════════
//  JAYA's Controller — CustomerController
//  trackCargo, getCargoStatus, getCustomerCargo
// ══════════════════════════════════════════════════════════════
@RestController
@RequestMapping("/api/customer")
public class CustomerController {

    @Autowired
    private CargoService cargoService;

    @Autowired
    private DriverRepository driverRepository;

    // ── JAYA: trackCargo() ────────────────────────────────────────────────────
    // GET /api/customer/track/{cargoId}
    // Returns full tracking info: cargo + driver name
    @GetMapping("/track/{cargoId}")
    public Map<String, Object> trackCargo(@PathVariable Long cargoId) {
        Map<String, Object> result = new HashMap<>();
        Cargo cargo = cargoService.findCargoById(cargoId);

        if (cargo == null) {
            result.put("error", "Cargo not found for ID: " + cargoId);
            return result;
        }

        result.put("cargoId",       cargo.getId());
        result.put("content",       cargo.getContent());
        result.put("size",          cargo.getSize());
        result.put("destination",   cargo.getDestination());
        result.put("status",        cargo.getStatus());
        result.put("customerName",  cargo.getCustomerName());

        // Also include driver info if assigned
        if (cargo.getDriverId() != null) {
            Driver driver = driverRepository.findById(cargo.getDriverId()).orElse(null);
            if (driver != null) {
                result.put("driverName",  driver.getName());
                result.put("driverPhone", driver.getPhone());
            }
        } else {
            result.put("driverName",  "Not yet assigned");
            result.put("driverPhone", "—");
        }

        return result;
    }

    // ── JAYA: getCargoStatus() ────────────────────────────────────────────────
    // GET /api/customer/status/{cargoId}
    // Returns just the status of a cargo
    @GetMapping("/status/{cargoId}")
    public Map<String, String> getCargoStatus(@PathVariable Long cargoId) {
        Cargo cargo = cargoService.findCargoById(cargoId);
        if (cargo == null) {
            return Map.of("status", "NOT_FOUND");
        }
        return Map.of(
            "cargoId", String.valueOf(cargo.getId()),
            "status",  cargo.getStatus(),
            "content", cargo.getContent()
        );
    }

    // ── JAYA: getCustomerCargo() ──────────────────────────────────────────────
    // GET /api/customer/my-cargo?email=ravi@email.com
    // Returns all cargo belonging to a customer by email
    @GetMapping("/my-cargo")
    public List<Cargo> getCustomerCargo(@RequestParam String email) {
        return cargoService.getCargoByCustomerEmail(email);
    }
}
