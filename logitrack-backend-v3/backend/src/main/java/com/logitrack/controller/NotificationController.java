package com.logitrack.controller;

import com.logitrack.entity.Notification;
import com.logitrack.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

// ══════════════════════════════════════════════════════════════
//  SUJANI's Controller — NotificationController
//  sendNotification, getAll, markRead, markAllRead, delete, unreadCount
// ══════════════════════════════════════════════════════════════
@RestController
@RequestMapping("/api/notification")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    // ── SUJANI: sendNotification() ────────────────────────────────────────────
    // POST /api/notification/send
    // Body: { "message":"...", "type":"GENERAL", "cargoId":1, "recipient":"email" }
    @PostMapping("/send")
    public Notification sendNotification(@RequestBody Map<String, Object> body) {
        String message   = (String) body.get("message");
        String type      = (String) body.getOrDefault("type", "GENERAL");
        Long   cargoId   = body.get("cargoId") != null
                           ? Long.parseLong(body.get("cargoId").toString()) : null;
        String recipient = (String) body.getOrDefault("recipient", "ALL");

        return notificationService.sendNotification(message, type, cargoId, recipient);
    }

    // ── SUJANI: getAllNotifications() ─────────────────────────────────────────
    // GET /api/notification/all
    @GetMapping("/all")
    public List<Notification> getAllNotifications() {
        return notificationService.getAllNotifications();
    }

    // ── SUJANI: markAsRead() ─────────────────────────────────────────────────
    // PUT /api/notification/read/{id}
    @PutMapping("/read/{id}")
    public Notification markAsRead(@PathVariable Long id) {
        return notificationService.markAsRead(id);
    }

    // ── SUJANI: markAllRead() ─────────────────────────────────────────────────
    // PUT /api/notification/read-all
    @PutMapping("/read-all")
    public Map<String, String> markAllRead() {
        notificationService.markAllRead();
        return Map.of("message", "All notifications marked as read");
    }

    // ── SUJANI: deleteNotification() ─────────────────────────────────────────
    // DELETE /api/notification/delete/{id}
    @DeleteMapping("/delete/{id}")
    public Map<String, String> deleteNotification(@PathVariable Long id) {
        notificationService.deleteNotification(id);
        return Map.of("message", "Notification deleted");
    }

    // ── SUJANI: getUnreadCount() ─────────────────────────────────────────────
    // GET /api/notification/unread-count
    @GetMapping("/unread-count")
    public Map<String, Long> getUnreadCount() {
        return Map.of("count", notificationService.getUnreadCount());
    }
}
