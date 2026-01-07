package com.AimlWare.hrSystem.repo;
import com.AimlWare.hrSystem.model.AttendancePolicy;
import com.AimlWare.hrSystem.model.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AttendancePolicyRepository extends JpaRepository<AttendancePolicy, Integer> {


    Optional<Object> findByDepartmentId(Integer departmentId);


    // Main method you requested - find attendance policies by department ID
    List<AttendancePolicy> findAllByDepartment_Id(Integer departmentId);

    // Alternative method using Department object
    List<AttendancePolicy> findAllByDepartment(Department department);


    // Main method - find single attendance policy by department ID
    Optional<AttendancePolicy> findByDepartment_Id(Integer departmentId);

    // Alternative method using Department object
    Optional<AttendancePolicy> findByDepartment(Department department);


}
