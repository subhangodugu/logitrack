package com.logitrack.service;

import com.logitrack.entity.Notification;
import com.logitrack.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

// ══════════════════════════════════════════════════════════════
//  SUJANI's Service — NotificationService
// ══════════════════════════════════════════════════════════════
@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    // ── sendNotification() ────────────────────────────────────────────────────
    // Sujani: Creates and saves a new notification
    public Notification sendNotification(String message, String type,
                                         Long cargoId, String recipient) {
        String now = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm"));
        Notification n = new Notification(message, type, cargoId, recipient, now);
        return notificationRepository.save(n);
    }

    // ── getAllNotifications() ─────────────────────────────────────────────────
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    // ── getNotificationsForRecipient() ───────────────────────────────────────
    public List<Notification> getNotificationsForRecipient(String recipient) {
        return notificationRepository.findByRecipient(recipient);
    }

    // ── markAsRead() ──────────────────────────────────────────────────────────
    public Notification markAsRead(Long id) {
        Notification n = notificationRepository.findById(id).orElse(null);
        if (n == null) return null;
        n.setRead(true);
        return notificationRepository.save(n);
    }

    // ── markAllRead() ─────────────────────────────────────────────────────────
    public void markAllRead() {
        List<Notification> all = notificationRepository.findAll();
        for (Notification n : all) {
            n.setRead(true);
        }
        notificationRepository.saveAll(all);
    }

    // ── deleteNotification() ─────────────────────────────────────────────────
    public void deleteNotification(Long id) {
        notificationRepository.deleteById(id);
    }

    // ── getUnreadCount() ─────────────────────────────────────────────────────
    public long getUnreadCount() {
        return notificationRepository.countByIsRead(false);
    }
}
