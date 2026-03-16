package com.logitrack.repository;

import com.logitrack.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find by username + password for login
    User findByUsernameAndPassword(String username, String password);

    // Check if username already taken
    boolean existsByUsername(String username);

    // Check if email already taken
    boolean existsByEmail(String email);
}
