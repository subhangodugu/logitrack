package com.logitrack.entity;

import jakarta.persistence.*;

// ENTITY: Notification — auto-created whenever cargo status changes
@Entity
@Table(name = "notifications")
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;      // "Cargo #3 is now IN_TRANSIT"
    private String type;         // STATUS_UPDATE / ASSIGNMENT / GENERAL
    private Long   cargoId;      // which cargo triggered this
    private String recipient;    // who should see it (customer email or name)
    private boolean isRead;      // false = shows red badge
    private String createdAt;    // timestamp string

    // ── Constructors ─────────────────────────────────────────────────────────
    public Notification() {}

    public Notification(String message, String type, Long cargoId,
                        String recipient, String createdAt) {
        this.message   = message;
        this.type      = type;
        this.cargoId   = cargoId;
        this.recipient = recipient;
        this.createdAt = createdAt;
        this.isRead    = false;
    }

    // ── Getters & Setters ─────────────────────────────────────────────────────
    public Long    getId()                   { return id; }
    public void    setId(Long id)            { this.id = id; }

    public String  getMessage()              { return message; }
    public void    setMessage(String m)      { this.message = m; }

    public String  getType()                 { return type; }
    public void    setType(String t)         { this.type = t; }

    public Long    getCargoId()              { return cargoId; }
    public void    setCargoId(Long c)        { this.cargoId = c; }

    public String  getRecipient()            { return recipient; }
    public void    setRecipient(String r)    { this.recipient = r; }

    public boolean isRead()                  { return isRead; }
    public void    setRead(boolean r)        { this.isRead = r; }

    public String  getCreatedAt()            { return createdAt; }
    public void    setCreatedAt(String c)    { this.createdAt = c; }
}
