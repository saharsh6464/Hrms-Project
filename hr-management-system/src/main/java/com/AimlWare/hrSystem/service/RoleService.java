package com.AimlWare.hrSystem.service;

import com.AimlWare.hrSystem.model.Role;
import com.AimlWare.hrSystem.repo.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class RoleService {
    @Autowired
    private RoleRepository repo;
    public List<Role> findAll() {
        return repo.findAll();
    }
    public Optional<Role> findById(Integer id) {
        return repo.findById(id);
    }
    public Role save(Role role) {
        return repo.save(role);
    }
    public void deleteById(Integer id) {
        repo.deleteById(id);
    }
}
