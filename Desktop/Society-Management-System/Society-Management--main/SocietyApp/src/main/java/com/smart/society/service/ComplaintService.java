package com.smart.society.service;

import com.smart.society.entity.*;
import com.smart.society.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository repository;

    public List<Complaint> getAllComplaints() {
        return repository.findAll();
    }

    public Complaint addComplaint(Complaint complaint) {
        return repository.save(complaint);
    }

    public Complaint updateComplaint(Long id, Complaint complaintDetails) {
        Complaint complaint = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Complaint not found"));
        complaint.setCategory(complaintDetails.getCategory());
        complaint.setDescription(complaintDetails.getDescription());
        complaint.setDate(complaintDetails.getDate());
        return repository.save(complaint);
    }

    public void deleteComplaint(Long id) {
        repository.deleteById(id);
    }
}
