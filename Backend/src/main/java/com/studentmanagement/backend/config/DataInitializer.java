package com.studentmanagement.backend.config;

import com.studentmanagement.backend.model.Admin;
import com.studentmanagement.backend.repository.AdminRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(AdminRepository adminRepository, PasswordEncoder passwordEncoder) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        String adminEmail = "admin@gmail.com";
        String adminPassword = "Admin@123";

        Admin admin = adminRepository.findByEmail(adminEmail)
                .orElseGet(() -> Admin.builder()
                    .fullName("System Admin")
                    .email(adminEmail)
                    .role("ADMIN")
                    .build());

        if (admin.getPassword() == null || !passwordEncoder.matches(adminPassword, admin.getPassword())) {
            admin.setPassword(passwordEncoder.encode(adminPassword));
        }

        adminRepository.save(admin);
        System.out.println("Default Admin credentials initialized successfully: " + adminEmail);
    }
}
