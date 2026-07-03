package com.example.complaint_portal.user.repository;

import com.example.complaint_portal.user.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Spring Data JPA magically writes the SQL for this based on the method name!
    // We need this specifically for the login process.
    Optional<User> findByEmail(String email);
    
    // Checks if an email is already registered during sign-up
    boolean existsByEmail(String email);
}   