package com.AimlWare.hrSystem.repo;

import com.AimlWare.hrSystem.model.AttendanceLog;
import com.AimlWare.hrSystem.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceLogRepository extends JpaRepository<AttendanceLog,Integer> {

    List<AttendanceLog> findByEmployeeId(Integer employeeId);

    List<AttendanceLog> findByEmployeeAndDate(Employee employee, LocalDate today);
}
