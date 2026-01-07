package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.model.AttendancePolicy;
import com.AimlWare.hrSystem.service.AttendancePolService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance-policies")
public class AttendancePolicyController {

    @Autowired
    private AttendancePolService service;

    @Transactional
    @GetMapping
    public List<AttendancePolicy> getAll() {
        return service.findAll();
    }

    @Transactional
    @GetMapping("/{id}")
    public ResponseEntity<AttendancePolicy> getById(@PathVariable Integer id) {
        return service.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public AttendancePolicy create(@RequestBody AttendancePolicy policy) {

        return service.save(policy);
    }

    @PutMapping("/{id}") public ResponseEntity<AttendancePolicy> update(@PathVariable Integer id, @RequestBody AttendancePolicy details) {
        return service.findById(id).map(policy -> {
            return ResponseEntity.ok(service.save(policy)); }).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @Transactional
    @GetMapping("/department/{departmentId}")
    public ResponseEntity<Object> getByDepartmentId(@PathVariable Integer departmentId) {
        return service.findByDepartmentId(departmentId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}


