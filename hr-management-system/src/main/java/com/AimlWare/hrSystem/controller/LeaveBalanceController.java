package com.AimlWare.hrSystem.controller;

import com.AimlWare.hrSystem.model.LeaveBalance;
import com.AimlWare.hrSystem.repo.LeaveBalanceRepository;
import com.AimlWare.hrSystem.service.LeaveBalanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
@RequestMapping("api/leave-balance")
@RestController
public class LeaveBalanceController {
    @Autowired
    private LeaveBalanceService service;

    @Autowired
    private LeaveBalanceRepository repo;
    @GetMapping("/{id}")
    public ResponseEntity<List<LeaveBalance>> getById(@PathVariable("id") int id) {
        List<LeaveBalance> obj = repo.findAllByEmployeeId(id);
        if (!obj.isEmpty()) {
            return new ResponseEntity<>(obj, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }


}
