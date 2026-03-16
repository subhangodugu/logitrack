package com.logitrack.service;

import com.logitrack.entity.Cargo;
import com.logitrack.repository.CargoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

// ══════════════════════════════════════════════════════════════
//  BHAVANA's Service — CargoService
//  Methods: saveCargo, findCargoById, findAllCargo, deleteCargo
//  CHARANYA uses this service in CargoController
// ══════════════════════════════════════════════════════════════
@Service
public class CargoService {

    @Autowired
    private CargoRepository cargoRepository;

    @Autowired
    private NotificationService notificationService;

    // ── BHAVANA: saveCargo() ──────────────────────────────────────────────────
    // Saves a new cargo to the database (used by Charanya's createCargo)
    public Cargo saveCargo(Cargo cargo) {
        cargo.setStatus("PENDING");  // new cargo always starts as PENDING
        Cargo saved = cargoRepository.save(cargo);

        // Auto-notify customer that cargo was created
        notificationService.sendNotification(
            "Your cargo #" + saved.getId() + " (" + saved.getContent() + ") has been created. Status: PENDING",
            "GENERAL",
            saved.getId(),
            saved.getCustomerEmail()
        );
        return saved;
    }

    // ── BHAVANA: findCargoById() ──────────────────────────────────────────────
    // Returns one cargo by its ID, or null if not found
    public Cargo findCargoById(Long id) {
        return cargoRepository.findById(id).orElse(null);
    }

    // ── BHAVANA: findAllCargo() ───────────────────────────────────────────────
    // Returns ALL cargo in the database
    public List<Cargo> findAllCargo() {
        return cargoRepository.findAll();
    }

    // ── BHAVANA: deleteCargo() ────────────────────────────────────────────────
    // Deletes a cargo by ID
    public void deleteCargo(Long id) {
        cargoRepository.deleteById(id);
    }

    // ── CHARANYA: updateCargo() ───────────────────────────────────────────────
    // Updates cargo fields and notifies customer of status change
    public Cargo updateCargo(Long id, Cargo updatedData) {
        Cargo existing = cargoRepository.findById(id).orElse(null);
        if (existing == null) return null;

        String oldStatus = existing.getStatus();

        // Update only non-null fields
        if (updatedData.getContent() != null)     existing.setContent(updatedData.getContent());
        if (updatedData.getSize() != null)         existing.setSize(updatedData.getSize());
        if (updatedData.getDestination() != null)  existing.setDestination(updatedData.getDestination());
        if (updatedData.getStatus() != null)       existing.setStatus(updatedData.getStatus());
        if (updatedData.getCustomerName() != null) existing.setCustomerName(updatedData.getCustomerName());
        if (updatedData.getCustomerEmail() != null) existing.setCustomerEmail(updatedData.getCustomerEmail());

        Cargo saved = cargoRepository.save(existing);

        // Notify customer only if status changed
        if (updatedData.getStatus() != null && !updatedData.getStatus().equals(oldStatus)) {
            notificationService.sendNotification(
                "Cargo #" + saved.getId() + " status updated: " + oldStatus + " → " + saved.getStatus(),
                "STATUS_UPDATE",
                saved.getId(),
                saved.getCustomerEmail()
            );
        }
        return saved;
    }

    // ── CHARANYA: assignCargoToDriver() ──────────────────────────────────────
    // Assigns a driver to a cargo and changes status to IN_TRANSIT
    public Cargo assignCargoToDriver(Long cargoId, Long driverId) {
        Cargo cargo = cargoRepository.findById(cargoId).orElse(null);
        if (cargo == null) return null;

        cargo.setDriverId(driverId);
        cargo.setStatus("IN_TRANSIT");
        Cargo saved = cargoRepository.save(cargo);

        // Notify customer that cargo is now moving
        notificationService.sendNotification(
            "Cargo #" + saved.getId() + " has been assigned to a driver and is now IN_TRANSIT!",
            "ASSIGNMENT",
            saved.getId(),
            saved.getCustomerEmail()
        );
        return saved;
    }

    // ── JAYA: getCustomerCargo() ──────────────────────────────────────────────
    public List<Cargo> getCargoByCustomerEmail(String email) {
        return cargoRepository.findByCustomerEmail(email);
    }
}
