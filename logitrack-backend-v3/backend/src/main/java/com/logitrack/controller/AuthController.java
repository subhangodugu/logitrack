package com.logitrack.controller;

import com.logitrack.entity.Driver;
import com.logitrack.entity.User;
import com.logitrack.repository.DriverRepository;
import com.logitrack.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

// ══════════════════════════════════════════════════════════════
//  AUTH Controller — login and register
//  No JWT — we use simple session-based approach via localStorage
// ══════════════════════════════════════════════════════════════
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DriverRepository driverRepository;

    // ── POST /api/auth/register ───────────────────────────────────────────────
    // Body: { "username":"john", "password":"1234", "email":"j@j.com",
    //         "name":"John", "role":"ADMIN" }
    // Roles: ADMIN  / DRIVER / CUSTOMER
    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody Map<String, String> body) {
        Map<String, Object> result = new HashMap<>();

        String username = body.get("username");
        String password = body.get("password");
        String email    = body.get("email");
        String name     = body.get("name");
        String role     = body.getOrDefault("role", "CUSTOMER").toUpperCase();

        // Validation
        if (username == null || username.isBlank()) {
            result.put("success", false); result.put("message", "Username is required"); return result;
        }
        if (userRepository.existsByUsername(username)) {
            result.put("success", false); result.put("message", "Username already taken"); return result;
        }
        if (userRepository.existsByEmail(email)) {
            result.put("success", false); result.put("message", "Email already registered"); return result;
        }

        User user = new User(username, password, email, name, role);

        // If DRIVER role → also create a Driver record automatically
        if (role.equals("DRIVER")) {
            Driver driver = new Driver(name, email, "", "", "Van");
            driver = driverRepository.save(driver);
            user.setDriverRefId(driver.getId());
        }

        User saved = userRepository.save(user);

        result.put("success",  true);
        result.put("message",  "Registered successfully");
        result.put("userId",   saved.getId());
        result.put("name",     saved.getName());
        result.put("role",     saved.getRole());
        result.put("email",    saved.getEmail());
        result.put("driverRefId", saved.getDriverRefId());
        return result;
    }

    // ── POST /api/auth/login ──────────────────────────────────────────────────
    // Body: { "username":"john", "password":"1234" }
    // Returns user info — frontend stores this in localStorage
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> body) {
        Map<String, Object> result = new HashMap<>();

        String username = body.get("username");
        String password = body.get("password");

        User user = userRepository.findByUsernameAndPassword(username, password);

        if (user == null) {
            result.put("success", false);
            result.put("message", "Invalid username or password");
            return result;
        }

        result.put("success",     true);
        result.put("userId",      user.getId());
        result.put("name",        user.getName());
        result.put("role",        user.getRole());
        result.put("email",       user.getEmail());
        result.put("username",    user.getUsername());
        result.put("driverRefId", user.getDriverRefId());
        return result;
    }
}
