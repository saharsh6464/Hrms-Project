package com.AimlWare.hrSystem.service;
import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.model.LeaveBalance;
import com.AimlWare.hrSystem.repo.LeaveBalanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
public class LeaveBalanceService {
    @Autowired private LeaveBalanceRepository repo;
    public List<LeaveBalance> findAll() { return repo.findAll(); }
    public Optional<LeaveBalance> findById(Integer id) { return repo.findById(id); }
    public LeaveBalance save(LeaveBalance balance) { return repo.save(balance); }
    public void deleteById(Integer id) { repo.deleteById(id); }


    public String allotBalance(LocalDate joinDate, int employeeId, String gender) {
        List<LeaveBalance> list = new ArrayList<>();
        String[] arr = {
                "Sick Leave",
                "Casual Leave",
                "Paid Leave",
                "Maternity Leave",
                "Paternity Leave"
        };

        // full-year allocations
        Map<String, Integer> yearlyAllocation = new HashMap<>();
        yearlyAllocation.put("Sick Leave", 10);
        yearlyAllocation.put("Casual Leave", 7);
        yearlyAllocation.put("Paid Leave", 15);
        yearlyAllocation.put("Maternity Leave", 90);
        yearlyAllocation.put("Paternity Leave", 15);

        int monthJoined = joinDate.getMonthValue();
        int monthsRemaining = 12 - monthJoined + 1; // include join month

        Employee emp = new Employee();
        emp.setId(employeeId); // assuming you have a setter

        for (String leaveType : arr) {

            // Gender-based filtering
            if (leaveType.equals("Maternity Leave") && !gender.equalsIgnoreCase("Female")) {
                continue; // skip maternity for non-females
            }
            if (leaveType.equals("Paternity Leave") && !gender.equalsIgnoreCase("Male")) {
                continue; // skip paternity for non-males
            }

            LeaveBalance obj = new LeaveBalance();
            obj.setEmployee(emp);
            obj.setLeaveType(leaveType);

            int fullYearLeave = yearlyAllocation.get(leaveType);

            // Decide if prorating is needed
            int allocated;
            if (leaveType.equals("Maternity Leave") || leaveType.equals("Paternity Leave")) {
                allocated = fullYearLeave; // usually not prorated
            } else {
                allocated = (int) Math.round((fullYearLeave / 12.0) * monthsRemaining);
            }

            obj.setTotalAllocated(allocated);
            obj.setUsed(0);
            obj.setRemaining((double) allocated);

            list.add(obj);
        }

        repo.saveAll(list);

        return "Leave balance allotted for employee " + employeeId
                + " who joined in month " + monthJoined;
    }



}