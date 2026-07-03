package com.Internship.Complaint_Management_Portal.controller;

import com.Internship.Complaint_Management_Portal.dto.ComplaintDTO;
import com.Internship.Complaint_Management_Portal.service.ComplaintService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    @Autowired
    private ComplaintService complaintService;

    @GetMapping("/complaints")
    public ResponseEntity<Page<ComplaintDTO>> getAllComplaints(Pageable pageable) {
        return ResponseEntity.ok(complaintService.getAllComplaints(pageable));
    }

    @PutMapping("/complaints/{id}/status")
    public ResponseEntity<ComplaintDTO> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        return ResponseEntity.ok(complaintService.updateStatus(id, request.get("status")));
    }

    @PutMapping("/complaints/{id}/assign")
    public ResponseEntity<ComplaintDTO> assignComplaint(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(complaintService.assignComplaint(id, authentication.getName()));
    }
}
