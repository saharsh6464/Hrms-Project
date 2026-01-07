package com.AimlWare.hrSystem.repo;
import com.AimlWare.hrSystem.model.LeaveBalance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LeaveBalanceRepository extends JpaRepository<LeaveBalance, Integer> {
    Optional<LeaveBalance> findByEmployeeIdAndLeaveType(int id, String leaveType);
    List<LeaveBalance> findAllByEmployeeId(int id);
}