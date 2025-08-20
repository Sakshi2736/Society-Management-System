package com.smart.society.controller;

import com.smart.society.entity.*;
import com.smart.society.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    @Autowired
    private ComplaintService service;

    @GetMapping
    public List<Complaint> getComplaints() {
        return service.getAllComplaints();
    }
    
    @PostMapping
    public Complaint addComplaint(@RequestBody Complaint complaint) {
        return service.addComplaint(complaint);
    }

    @PutMapping("/{id}")
    public Complaint updateComplaint(@PathVariable Long id, @RequestBody Complaint complaint) {
        return service.updateComplaint(id, complaint);
    }

    @DeleteMapping("/{id}")
    public void deleteComplaint(@PathVariable Long id) {
        service.deleteComplaint(id);
    }
}
