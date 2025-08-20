package com.smart.society.service;

import com.smart.society.entity.*;
import com.smart.society.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
@Service
public class UserService {
    @Autowired
    private UserRepository repo;

    public User signup(User user) {
        return repo.save(user);
    }

    public boolean login(String username, String password) {
        return repo.findByUsername(username)
                   .map(u -> u.getPassword().equals(password))
                   .orElse(false);
    }
}
