package com.AimlWare.hrSystem.service;


import com.AimlWare.hrSystem.model.AuditLog;
import com.AimlWare.hrSystem.repo.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
class AuditLogService {
    @Autowired private AuditLogRepository repo;
    public List<AuditLog> findAll() { return repo.findAll(); }
    public Optional<AuditLog> findById(Integer id) { return repo.findById(id); }
    public AuditLog save(AuditLog log) { return repo.save(log); }
    public void deleteById(Integer id) { repo.deleteById(id); }
}
