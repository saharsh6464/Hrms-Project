package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.Dto.EmployeeResponseDTO;
import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.repo.EmployeeRepository;
import com.AimlWare.hrSystem.service.EmpService;
import com.AimlWare.hrSystem.service.LeaveBalanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;


@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    @Autowired
    private EmpService service;

    @Autowired
    private LeaveBalanceService leaveservice;

    @Autowired
    private EmployeeRepository repo;

    @GetMapping("/{id}")
    public Employee EmployeegetById(@PathVariable Integer id) {
        Optional<Employee> emp = repo.findById(id);
        if(emp.isPresent()){
           return emp.get();
        }else{
            return null;
        }
    }


    @GetMapping
    public List<EmployeeResponseDTO> getAll() {
        return service.findAll();
    }
    @GetMapping("/dto/{id}")
    public ResponseEntity<EmployeeResponseDTO> getById(@PathVariable Integer id) {
        EmployeeResponseDTO emp = service.findById(id);
       if(emp!=null){
           return ResponseEntity.ok(emp);
       }else{
           return ResponseEntity.notFound().build();
       }
    }
    @PostMapping
    public String create(@RequestBody Employee employee) {
        System.out.println(employee);
        Employee obj = service.save(employee);
        return  leaveservice.allotBalance(LocalDate.now(),obj.getId(),obj.getGender());
    }

    @PutMapping("updateRole/{id}")
    public ResponseEntity<Employee> updateRole(@PathVariable Integer id, @RequestBody Employee details) {
        Optional<Employee> emp = service.findByIdput(id);
        if(emp.isPresent()){
            Employee existingEmployee = emp.get();
            existingEmployee.setRole(details.getRole());
            Employee updatedEmployee = service.save(existingEmployee);
            return ResponseEntity.ok(service.save(existingEmployee));
        }else{
            return ResponseEntity.notFound().build();
        }
    }


    @PutMapping("/{id}")
    public ResponseEntity<Employee> update(@PathVariable Integer id, @RequestBody Employee details) {
        Optional<Employee> emp = service.findByIdput(id);
        if(emp.isPresent()){
            Employee existingEmployee = emp.get();
            existingEmployee.setName(details.getName());
            existingEmployee.setEmail(details.getEmail());
            existingEmployee.setDepartment(details.getDepartment());
            existingEmployee.setPhone(details.getPhone());
            existingEmployee.setEmail(details.getEmail());
            Employee updatedEmployee = service.save(existingEmployee);
            return ResponseEntity.ok(service.save(existingEmployee));
        }else{
            return ResponseEntity.notFound().build();
        }
    }

}