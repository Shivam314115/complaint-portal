package com.Internship.Complaint_Management_Portal.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ComplaintRequest {
    @NotBlank
    private String title;
    @NotBlank
    private String description;
    @NotBlank
    private String category;
    @NotBlank
    private String priority; // LOW, MEDIUM, HIGH, CRITICAL
}
