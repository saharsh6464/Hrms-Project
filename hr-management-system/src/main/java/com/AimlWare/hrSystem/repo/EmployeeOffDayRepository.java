package com.AimlWare.hrSystem.repo;
import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.model.EmployeeOffDay;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeOffDayRepository extends JpaRepository<EmployeeOffDay, Integer> {
    List<EmployeeOffDay> findAllByEmployee_Id(Integer employeeId);

    boolean existsByEmployeeAndDate(Employee employee, LocalDate dateToProcess);




}