package com.Internship.Complaint_Management_Portal.controller;

import com.Internship.Complaint_Management_Portal.dto.ComplaintDTO;
import com.Internship.Complaint_Management_Portal.dto.ComplaintRequest;
import com.Internship.Complaint_Management_Portal.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {
    @Autowired
    private ComplaintService complaintService;

    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<ComplaintDTO> createComplaint(@Valid @RequestBody ComplaintRequest request, Authentication authentication) {
        return ResponseEntity.ok(complaintService.createComplaint(request, authentication.getName()));
    }

    @GetMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<ComplaintDTO>> getMyComplaints(Authentication authentication) {
        return ResponseEntity.ok(complaintService.getComplaintsByUser(authentication.getName()));
    }
}
