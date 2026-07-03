package com.Internship.Complaint_Management_Portal.service;

import com.Internship.Complaint_Management_Portal.dto.ComplaintDTO;
import com.Internship.Complaint_Management_Portal.dto.ComplaintRequest;
import com.Internship.Complaint_Management_Portal.model.*;
import com.Internship.Complaint_Management_Portal.repository.ComplaintRepository;
import com.Internship.Complaint_Management_Portal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComplaintService {
    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public ComplaintDTO createComplaint(ComplaintRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        Complaint complaint = Complaint.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .priority(Priority.valueOf(request.getPriority().toUpperCase()))
                .status(Status.OPEN)
                .createdBy(user)
                .build();

        Complaint saved = complaintRepository.save(complaint);
        return mapToDTO(saved);
    }

    public List<ComplaintDTO> getComplaintsByUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return complaintRepository.findByCreatedBy(user).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public Page<ComplaintDTO> getAllComplaints(Pageable pageable) {
        return complaintRepository.findAll(pageable).map(this::mapToDTO);
    }

    @Transactional
    public ComplaintDTO updateStatus(Long id, String status) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
        complaint.setStatus(Status.valueOf(status.toUpperCase()));
        return mapToDTO(complaintRepository.save(complaint));
    }

    @Transactional
    public ComplaintDTO assignComplaint(Long id, String adminEmail) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Admin not found"));
        complaint.setAssignedTo(admin);
        complaint.setStatus(Status.IN_PROGRESS);
        return mapToDTO(complaintRepository.save(complaint));
    }

    public ComplaintDTO mapToDTO(Complaint complaint) {
        return ComplaintDTO.builder()
                .id(complaint.getId())
                .title(complaint.getTitle())
                .description(complaint.getDescription())
                .category(complaint.getCategory())
                .priority(complaint.getPriority())
                .status(complaint.getStatus())
                .createdByEmail(complaint.getCreatedBy().getEmail())
                .assignedToEmail(complaint.getAssignedTo() != null ? complaint.getAssignedTo().getEmail() : null)
                .createdAt(complaint.getCreatedAt())
                .updatedAt(complaint.getUpdatedAt())
                .build();
    }
}
