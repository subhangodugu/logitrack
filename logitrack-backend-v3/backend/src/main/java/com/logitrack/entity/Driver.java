package com.logitrack.entity;

import jakarta.persistence.*;

// ENTITY: Driver — the delivery person
@Entity
@Table(name = "drivers")
public class Driver {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;
    private String licenseNumber;  // driver's license
    private String vehicleType;    // Truck / Van / Bike

    // ── Constructors ─────────────────────────────────────────────────────────
    public Driver() {}

    public Driver(String name, String email, String phone,
                  String licenseNumber, String vehicleType) {
        this.name          = name;
        this.email         = email;
        this.phone         = phone;
        this.licenseNumber = licenseNumber;
        this.vehicleType   = vehicleType;
    }

    // ── Getters & Setters ─────────────────────────────────────────────────────
    public Long   getId()                       { return id; }
    public void   setId(Long id)                { this.id = id; }

    public String getName()                     { return name; }
    public void   setName(String name)          { this.name = name; }

    public String getEmail()                    { return email; }
    public void   setEmail(String email)        { this.email = email; }

    public String getPhone()                    { return phone; }
    public void   setPhone(String phone)        { this.phone = phone; }

    public String getLicenseNumber()            { return licenseNumber; }
    public void   setLicenseNumber(String l)    { this.licenseNumber = l; }

    public String getVehicleType()              { return vehicleType; }
    public void   setVehicleType(String v)      { this.vehicleType = v; }
}
