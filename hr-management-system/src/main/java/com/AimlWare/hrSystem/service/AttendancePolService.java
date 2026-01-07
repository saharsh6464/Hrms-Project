package com.AimlWare.hrSystem.service;

import com.AimlWare.hrSystem.model.AttendancePolicy;
import com.AimlWare.hrSystem.repo.AttendancePolicyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AttendancePolService {
    @Autowired
    private AttendancePolicyRepository repo;
    public List<AttendancePolicy> findAll() {
        return repo.findAll();
    }
    public Optional<AttendancePolicy> findById(Integer id) {
        return repo.findById(id);
    }
    public AttendancePolicy save(AttendancePolicy policy) {
        return repo.save(policy);
    }
    public void deleteById(Integer id) {
        repo.deleteById(id);
    }

    public Optional<Object> findByDepartmentId(Integer departmentId) {
            return repo.findByDepartmentId(departmentId);
    }
}
