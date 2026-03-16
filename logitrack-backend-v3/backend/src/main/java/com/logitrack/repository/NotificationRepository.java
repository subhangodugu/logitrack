package com.logitrack.repository;

import com.logitrack.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

// ══════════════════════════════════════════════════════════════
//  SUJANI's Repository — NotificationRepository
// ══════════════════════════════════════════════════════════════
@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    // Get all notifications for a recipient
    List<Notification> findByRecipient(String recipient);

    // Get all unread notifications for a recipient
    List<Notification> findByRecipientAndIsRead(String recipient, boolean isRead);

    // Get all notifications linked to a cargo
    List<Notification> findByCargoId(Long cargoId);

    // Count unread (for the bell badge number)
    long countByIsRead(boolean isRead);
}
