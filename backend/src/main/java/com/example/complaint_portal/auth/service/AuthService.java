package com.example.complaint_portal.auth.service;

import com.example.complaint_portal.auth.security.JwtService;
import com.example.complaint_portal.user.dto.AuthResponse;
import com.example.complaint_portal.user.dto.LoginRequest;
import com.example.complaint_portal.user.dto.RegisterRequest;
import com.example.complaint_portal.user.model.Role;
import com.example.complaint_portal.user.model.User;
import com.example.complaint_portal.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    // Your existing register method (Updated to return AuthResponse instead of a String)
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already registered!");
        }

        var user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .build();

        userRepository.save(user);
        
        // Generate a token immediately upon registration so they don't have to log in again
        var jwtToken = jwtService.generateToken(user);
        return new AuthResponse(jwtToken);
    }

    // NEW: The Login Method
    public AuthResponse login(LoginRequest request) {
        // 1. This line does the heavy lifting. If the password is wrong, it throws an error.
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        // 2. If we get here, the user is authenticated! Fetch them from the DB.
        var user = userRepository.findByEmail(request.getEmail()).orElseThrow();
        
        // 3. Generate their JWT token
        var jwtToken = jwtService.generateToken(user);
        
        // 4. Send it back
        return new AuthResponse(jwtToken);
    }
}           