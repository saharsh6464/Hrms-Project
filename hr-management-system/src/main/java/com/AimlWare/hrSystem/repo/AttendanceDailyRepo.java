package com.AimlWare.hrSystem.repo;

import com.AimlWare.hrSystem.model.AttendanceDaily;
import com.AimlWare.hrSystem.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceDailyRepo extends JpaRepository<AttendanceDaily,Integer> {
    List<AttendanceDaily> findByEmployeeId(Integer employeeId);


    Optional<AttendanceDaily> findByEmployeeAndDate(Employee employee, LocalDate today);
}
