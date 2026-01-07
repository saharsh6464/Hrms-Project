package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.Dto.AttendanceDailyDTO;
import com.AimlWare.hrSystem.model.AttendanceDaily;
import com.AimlWare.hrSystem.repo.AttendanceDailyRepo;
import com.AimlWare.hrSystem.service.attendanceDailyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceDailyController {

    @Autowired
    private attendanceDailyService attendanceService;

    @Autowired
    private AttendanceDailyRepo repo;

    /**
     * Triggers the daily attendance processing logic for all active employees.
     * This endpoint is intended to be called by a scheduler or an administrator.
     *
     * @return A confirmation message with the count of processed employees.
     */
    @PostMapping("/process-daily")
    public ResponseEntity<String> processDailyAttendance() {
        try {
            String result = attendanceService.updateAttendance();
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            // It's good practice to log the exception here
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("An error occurred during daily attendance processing: " + e.getMessage());
        }
    }

    @PostMapping("/add-multiple")
    public ResponseEntity<String> addMultipleAttendances(@RequestBody List<AttendanceDaily> attendanceList) {
        try {
            repo.saveAll(attendanceList);
            return ResponseEntity.status(HttpStatus.CREATED).body("Attendance records added successfully.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to add attendance records: " + e.getMessage());
        }
    }

    /**
     * Retrieves the daily attendance records for all employees.
     * Intended for Admin or HR roles.
     *
     * @return A list of all daily attendance records.
     */
    @GetMapping("/all")
    public ResponseEntity<List<AttendanceDailyDTO>> getAllDailyAttendance() {
        List<AttendanceDaily> attendanceList = attendanceService.findALL();
        List<AttendanceDailyDTO> finalans = new ArrayList<>();
        for(AttendanceDaily x : attendanceList){
            AttendanceDailyDTO obj = new AttendanceDailyDTO();
            obj.setDate(x.getDate());
            obj.setRemarks(x.getRemarks());
            obj.setLastCheckOut(x.getLastCheckOut());
            obj.setName(x.getEmployee().getName());
            obj.setFirstCheckIn(x.getFirstCheckIn());
            obj.setTotalHours(x.getTotalHours());

            finalans.add(obj);
        }
        return ResponseEntity.ok(finalans);
    }

    /**
     * Retrieves the daily attendance records for a specific employee by their ID.
     * Intended for individual employees to view their own attendance.
     *
     * @param employeeId The ID of the employee.
     * @return A list of the specified employee's daily attendance records.
     */
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<AttendanceDaily>> getAttendanceByEmployeeId(@PathVariable int employeeId) {
        List<AttendanceDaily> attendanceList = attendanceService.findALlById(employeeId);
        return ResponseEntity.ok(attendanceList);
    }
}