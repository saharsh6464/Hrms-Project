package com.AimlWare.hrSystem.repo;
import com.AimlWare.hrSystem.model.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Integer> {

    @Query("SELECT lr FROM LeaveRequest lr " +
            "WHERE (:employeeId IS NULL OR lr.employee.id = :employeeId) " +
            "AND (:status IS NULL OR lr.status = :status)")
    List<LeaveRequest> findAllByCriteria(
            @Param("employeeId") Integer employeeId,
            @Param("status") String status
    );

    // Optional: Find all requests for a specific employee
    @Transactional(readOnly = true)
    List<LeaveRequest> findAllByEmployeeId(int employeeId);
}