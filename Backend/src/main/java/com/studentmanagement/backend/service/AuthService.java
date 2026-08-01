package com.studentmanagement.backend.service;

import com.studentmanagement.backend.dto.LoginRequest;
import com.studentmanagement.backend.dto.LoginResponse;
import com.studentmanagement.backend.exception.ResourceNotFoundException;
import com.studentmanagement.backend.model.Admin;
import com.studentmanagement.backend.repository.AdminRepository;
import com.studentmanagement.backend.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final AdminRepository adminRepository;
    private final JwtService jwtService;

    public AuthService(
            AuthenticationManager authenticationManager,
            AdminRepository adminRepository,
            JwtService jwtService
    ) {
        this.authenticationManager = authenticationManager;
        this.adminRepository = adminRepository;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest loginRequest) {
        // Authenticate credentials against SecurityContext / UserDetailsService
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getEmail(),
                        loginRequest.getPassword()
                )
        );

        // Retrieve Admin document
        Admin admin = adminRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found with email: " + loginRequest.getEmail()));

        // Construct UserDetails for token generation
        UserDetails userDetails = new User(
                admin.getEmail(),
                admin.getPassword(),
                Collections.emptyList()
        );

        String jwtToken = jwtService.generateToken(userDetails);

        return LoginResponse.builder()
                .token(jwtToken)
                .tokenType("Bearer")
                .email(admin.getEmail())
                .role(admin.getRole())
                .build();
    }
}
