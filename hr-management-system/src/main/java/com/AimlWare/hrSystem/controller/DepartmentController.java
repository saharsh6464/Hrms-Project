package com.AimlWare.hrSystem.controller;


import com.AimlWare.hrSystem.model.Department;
import com.AimlWare.hrSystem.service.DeptService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {
    @Autowired
    private DeptService service;

    @GetMapping
    public List<Department> getAll(){
        return service.findAll();
    }


    @GetMapping("/{id}")
    public ResponseEntity<Department> getById(@PathVariable Integer id) {
        Optional<Department> dept = service.findById(id);

        if (dept.isPresent()) {
            return ResponseEntity.ok(dept.get());
        } else {
            return ResponseEntity.notFound().build();
        }

    }

    @PostMapping
    public Department create(@RequestBody Department department) {
        return service.save(department);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Department> update(@PathVariable Integer id, @RequestBody Department departmentDetails) {
            Optional<Department> dept = service.findById(id);
            if(dept.isPresent()){
                Department exisitingDept = dept.get();
                exisitingDept.setId(departmentDetails.getId());
                exisitingDept.setName(departmentDetails.getName());
                service.save(exisitingDept);
                return ResponseEntity.ok(exisitingDept);

            }else{
                return ResponseEntity.notFound().build();
            }


    }


}