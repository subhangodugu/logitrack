package com.logitrack.controller;

import com.logitrack.entity.Cargo;
import com.logitrack.service.CargoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

// ══════════════════════════════════════════════════════════════
//  CHARANYA's Controller — CargoController
//  createCargo, updateCargo, deleteCargo, assignCargoToDriver
// ══════════════════════════════════════════════════════════════
@RestController
@RequestMapping("/api/cargo")
public class CargoController {

    @Autowired
    private CargoService cargoService;

    // ── CHARANYA: createCargo() ───────────────────────────────────────────────
    // POST /api/cargo/create
    // Body: { "content":"Laptops", "size":"Large", "destination":"Hyderabad",
    //         "customerName":"Ravi", "customerEmail":"ravi@email.com" }
    @PostMapping("/create")
    public Cargo createCargo(@RequestBody Cargo cargo) {
        return cargoService.saveCargo(cargo);
    }

    // ── CHARANYA: updateCargo() ───────────────────────────────────────────────
    // PUT /api/cargo/update/{id}
    // Body: any fields you want to change
    @PutMapping("/update/{id}")
    public Cargo updateCargo(@PathVariable Long id, @RequestBody Cargo cargo) {
        return cargoService.updateCargo(id, cargo);
    }

    // ── CHARANYA: deleteCargo() ───────────────────────────────────────────────
    // DELETE /api/cargo/delete/{id}
    @DeleteMapping("/delete/{id}")
    public Map<String, String> deleteCargo(@PathVariable Long id) {
        cargoService.deleteCargo(id);
        return Map.of("message", "Cargo #" + id + " deleted successfully");
    }

    // ── CHARANYA: assignCargoToDriver() ──────────────────────────────────────
    // PUT /api/cargo/assign/{cargoId}/driver/{driverId}
    @PutMapping("/assign/{cargoId}/driver/{driverId}")
    public Cargo assignCargoToDriver(@PathVariable Long cargoId,
                                     @PathVariable Long driverId) {
        return cargoService.assignCargoToDriver(cargoId, driverId);
    }

    // ── BHAVANA: findCargoById() ──────────────────────────────────────────────
    // GET /api/cargo/{id}
    @GetMapping("/{id}")
    public Cargo findCargoById(@PathVariable Long id) {
        return cargoService.findCargoById(id);
    }

    // ── BHAVANA: findAllCargo() ───────────────────────────────────────────────
    // GET /api/cargo/all
    @GetMapping("/all")
    public List<Cargo> findAllCargo() {
        return cargoService.findAllCargo();
    }
}
