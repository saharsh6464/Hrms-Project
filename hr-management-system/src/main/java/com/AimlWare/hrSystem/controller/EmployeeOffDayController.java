package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.model.EmployeeOffDay;
import com.AimlWare.hrSystem.repo.EmployeeOffDayRepository;
import com.AimlWare.hrSystem.repo.EmployeeRepository;
import com.AimlWare.hrSystem.service.EmployeeOffService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employee-off-days")
class EmployeeOffDayController {
    @Autowired
    private EmployeeOffService service;

    @Autowired
    private EmployeeOffDayRepository repo;

    @GetMapping("/{id}")
    public List<EmployeeOffDay> getById(@PathVariable Integer id) {
        return service.findByEmpId(id);
    }



    @PostMapping
    public EmployeeOffDay create(@RequestBody EmployeeOffDay offDay) {
        return service.save(offDay);
    }

    @PostMapping("/bulk")
    public List<EmployeeOffDay> createBulk(@RequestBody List<EmployeeOffDay> offDays) {
        return service.saveEmployeeOffDays(offDays);
    }


    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
