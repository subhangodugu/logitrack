package com.logitrack.entity;

import jakarta.persistence.*;

// ENTITY: Cargo — the main shipment object in the system
// Table is auto-created by Hibernate in MySQL
@Entity
@Table(name = "cargo")
public class Cargo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String content;       // what's inside  e.g. "Electronics"
    private String size;          // Small / Medium / Large
    private String destination;   // delivery city  e.g. "Hyderabad"
    private String status;        // PENDING / IN_TRANSIT / DELIVERED
    private Long   driverId;      // assigned driver (null if not yet assigned)
    private String customerName;  // who this cargo belongs to
    private String customerEmail; // customer's email for tracking

    // ── Constructors ─────────────────────────────────────────────────────────
    public Cargo() {}

    public Cargo(String content, String size, String destination,
                 String customerName, String customerEmail) {
        this.content       = content;
        this.size          = size;
        this.destination   = destination;
        this.customerName  = customerName;
        this.customerEmail = customerEmail;
        this.status        = "PENDING";  // always starts as PENDING
    }

    // ── Getters & Setters ─────────────────────────────────────────────────────
    public Long   getId()            { return id; }
    public void   setId(Long id)     { this.id = id; }

    public String getContent()              { return content; }
    public void   setContent(String c)      { this.content = c; }

    public String getSize()                 { return size; }
    public void   setSize(String s)         { this.size = s; }

    public String getDestination()          { return destination; }
    public void   setDestination(String d)  { this.destination = d; }

    public String getStatus()               { return status; }
    public void   setStatus(String s)       { this.status = s; }

    public Long   getDriverId()             { return driverId; }
    public void   setDriverId(Long d)       { this.driverId = d; }

    public String getCustomerName()         { return customerName; }
    public void   setCustomerName(String n) { this.customerName = n; }

    public String getCustomerEmail()         { return customerEmail; }
    public void   setCustomerEmail(String e) { this.customerEmail = e; }
}
