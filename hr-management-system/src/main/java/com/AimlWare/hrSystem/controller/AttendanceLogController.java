package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.Dto.AttendanceLogDTO;
import com.AimlWare.hrSystem.model.AttendanceLog;
import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.repo.AttendanceLogRepository;
import com.AimlWare.hrSystem.repo.EmployeeRepository;
import com.AimlWare.hrSystem.service.AttendanceLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("api/attendance-logs/")
@RestController
public class AttendanceLogController {
    @Autowired
    private AttendanceLogService service;

    @Autowired
    private AttendanceLogRepository repo;

    @GetMapping
    public List<AttendanceLogDTO> findAll(){
        return service.findAll();
    }

    @GetMapping("employee/{employeeId}")
    public ResponseEntity<List<AttendanceLog>> getAttendanceLogsByEmployee(@PathVariable Integer employeeId) {
        // Fetch attendance logs for the employee
        List<AttendanceLog> logs = repo.findByEmployeeId(employeeId);
        return ResponseEntity.ok(logs);
    }

     @PostMapping("/attendance-logs")
    public String PutAttendance(@RequestBody AttendanceLog log){
            service.save(log);
            if(service.findById(log.getId()).isEmpty()){
                return "Failed";
            }else{
                return "success";
            }
     }

}
