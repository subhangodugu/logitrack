package com.logitrack.entity;

import jakarta.persistence.*;

// USER entity — stores login credentials and role
// Roles: ADMIN, DRIVER, CUSTOMER
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    private String password;
    private String email;
    private String name;

    // Role must be exactly one of: ADMIN, DRIVER, CUSTOMER
    private String role;

    // For DRIVER role: links to drivers table
    private Long driverRefId;

    public User() {}

    public User(String username, String password, String email, String name, String role) {
        this.username = username;
        this.password = password;
        this.email    = email;
        this.name     = name;
        this.role     = role;
    }

    // ── Getters & Setters ─────────────────────────────────────────────────────
    public Long   getId()                   { return id; }
    public void   setId(Long id)            { this.id = id; }

    public String getUsername()             { return username; }
    public void   setUsername(String u)     { this.username = u; }

    public String getPassword()             { return password; }
    public void   setPassword(String p)     { this.password = p; }

    public String getEmail()                { return email; }
    public void   setEmail(String e)        { this.email = e; }

    public String getName()                 { return name; }
    public void   setName(String n)         { this.name = n; }

    public String getRole()                 { return role; }
    public void   setRole(String r)         { this.role = r; }

    public Long   getDriverRefId()          { return driverRefId; }
    public void   setDriverRefId(Long d)    { this.driverRefId = d; }
}
