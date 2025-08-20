package com.smart.society.controller;

import com.smart.society.entity.Admin;
import com.smart.society.repository.ComplaintRepository;
import com.smart.society.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private ComplaintRepository complaintRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Admin admin) {
        boolean isValid = adminService.login(admin.getUsername(), admin.getPassword());
        if (isValid) {
            return ResponseEntity.ok("Login successful");
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }

    @GetMapping("/complaints")
    public ResponseEntity<?> getAllComplaints() {
        return ResponseEntity.ok(complaintRepository.findAll());
    }
}
