package com.AimlWare.hrSystem.service;
import com.AimlWare.hrSystem.Dto.AttendanceDailyDTO;
import com.AimlWare.hrSystem.model.AttendanceDaily;
import com.AimlWare.hrSystem.model.AttendanceLog;
import com.AimlWare.hrSystem.model.AttendancePolicy;
import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.repo.*;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class attendanceDailyService {
    @Autowired
    private AttendanceDailyRepo repo;

    //for ADMIN AND HR PURPOSE
    public List<AttendanceDaily> findALL(){
//        List<AttendanceDailyDTO> ans = new ArrayList<>();
        List<AttendanceDaily> list = repo.findAll();
//
//        for(AttendanceDaily x : list){
//            AttendanceDailyDTO obj = new AttendanceDailyDTO();
//            obj.setName(x.getEmployee().getName());
//            obj.setDate(x.getDate());
//            obj.setRemarks(x.getRemarks());
//            obj.setFirstCheckIn(x.getFirstCheckIn());
//            obj.setLastCheckOut(x.getLastCheckOut());
//            ans.add(obj);
//        }
        return list;
     }

     //FOR EMPLOYEE PURPOSE
     public List<AttendanceDaily> findALlById(int id){
//         List<AttendanceDailyDTO> ans = new ArrayList<>();
         List<AttendanceDaily> list = repo.findByEmployeeId(id);
//         for(AttendanceDaily x : list){
//             AttendanceDailyDTO obj = new AttendanceDailyDTO();
//             obj.setName(x.getEmployee().getName());
//             obj.setDate(x.getDate());
//             obj.setRemarks(x.getRemarks());
//             obj.setFirstCheckIn(x.getFirstCheckIn());
//             obj.setLastCheckOut(x.getLastCheckOut());
//             ans.add(obj);
//         }
         return list;
     }

//======================================================================//

// MAIN LOGIC OF HR SYSTEM //

//======================================================================//


    @Autowired
    private EmployeeRepository emprepo;

    @Autowired
    private AttendanceDailyRepo dailyrepo;

    @Autowired
    private EmployeeOffDayRepository empOffRepo;

    @Autowired
    private HolidayRepository holidayRepo;

    @Autowired
    private AttendancePolicyRepository polRepo;

    @Autowired
    private AttendanceLogRepository logRepo;

    @Transactional
    public String updateAttendance() {



        List<Employee> activeEmployees = emprepo.findAllByStatus(true); // Assuming you have this method

        int processedCount = 0;

        LocalDate today = LocalDate.now().minusDays(1);


        for (Employee employee : activeEmployees) {

// Use findByEmployeeAndDate to prevent creating duplicate entries for the same day
            Optional<AttendanceDaily> existingSummaryOpt = dailyrepo.findByEmployeeAndDate(employee, today);

            AttendanceDaily dailySummary = existingSummaryOpt.orElse(new AttendanceDaily());

            dailySummary.setEmployee(employee);

            dailySummary.setDate(today);



// 1️⃣ Check for a designated off-day first

            if (empOffRepo.existsByEmployeeAndDate(employee, today)) {

                dailySummary.setStatus("Off Day");

                dailySummary.setRemarks("Designated day off.");

                repo.save(dailySummary);

                processedCount++;

                continue; // Move to the next employee

            }





// 2️⃣Check if it's a working day based on department policy

            Optional<AttendancePolicy> policy = polRepo.findByDepartment_Id(employee.getDepartment().getId());
            if(!policy.isPresent()) {

                    dailySummary.setStatus("Policy Missing");

                    dailySummary.setRemarks("No attendance policy found for the department.");

                    repo.save(dailySummary);

                    processedCount++;

                    continue;
            }


            if (!isWorkingDay(today.getDayOfWeek(), policy.get().getWorkingDays())) {

                dailySummary.setStatus("Weekly Off");

                dailySummary.setRemarks("Non-working day as per department policy.");

                repo.save(dailySummary);

                processedCount++;

                continue; // Move to the next employee

            }

    // handles the holidays
            Date todayDate = Date.from(today.atStartOfDay(ZoneId.systemDefault()).toInstant());
            if(holidayRepo.existsByDate(todayDate)){
                dailySummary.setStatus("Holiday");
                dailySummary.setRemarks("Holiday As per Policy");

                repo.save(dailySummary);

                processedCount++;

                continue; // Move to the next employee
            }

// 3️ Process attendance logs for the working day

            List<AttendanceLog> logs = logRepo.findByEmployeeAndDate(employee, today);


            if (logs.isEmpty()) {

                dailySummary.setStatus("Absent");

                dailySummary.setRemarks("No attendance logs found.");

            } else {

                //global variables;
                LocalDateTime firstCheckIn = null;

                LocalDateTime lastCheckOut = null;

                long totalSecondsWorked = 0;



                for (AttendanceLog log : logs) {

                    if (log.getCheckInTime() != null) {

                        if (firstCheckIn == null || log.getCheckInTime().isBefore(firstCheckIn)) {

                            firstCheckIn = log.getCheckInTime();

                        }

                    }

                    if (log.getCheckOutTime() != null) {

                        if (lastCheckOut == null || log.getCheckOutTime().isAfter(lastCheckOut)) {

                            lastCheckOut = log.getCheckOutTime();

                        }// Calculate duration only if both check-in and check-out exist for this log entry

                        if (log.getCheckInTime() != null) {

                            totalSecondsWorked += Duration.between(log.getCheckInTime(), log.getCheckOutTime()).getSeconds();

                        }

                    }

                }


                dailySummary.setFirstCheckIn(firstCheckIn);

                dailySummary.setLastCheckOut(lastCheckOut);



                double totalHours = totalSecondsWorked / 3600.0;

                dailySummary.setTotalHours(Math.round(totalHours * 100.0) / 100.0); // Round to 2 decimal places



// Determine status based on hours

                if(lastCheckOut == null){

                    dailySummary.setStatus("Review");

                    dailySummary.setRemarks("Employee is present but did not check out.");

                } else if (totalHours >= policy.get().getMinHoursPerDay()) {

                    dailySummary.setStatus("Present");

                    dailySummary.setRemarks("Full day present.");

                } else if (totalHours >= (policy.get().getMinHoursPerDay() / 2.0)) {

                    dailySummary.setStatus("Half Day");

                    dailySummary.setRemarks("Worked less than the minimum required hours.");

                } else {

                    dailySummary.setStatus("Short");

                    dailySummary.setRemarks("Present but worked significantly less than required hours.");

                }

            }

            repo.save(dailySummary);

            processedCount++;

        }

        return "Attendance summary updated for " + processedCount + " employees.";

    }

    private boolean isWorkingDay(DayOfWeek day, String workingDaysPolicy) {

        if (workingDaysPolicy == null || workingDaysPolicy.trim().isEmpty()) {

            return false; // Default to not a working day if policy is missing

        }


        String policy = workingDaysPolicy.toLowerCase();

        int dayValue = day.getValue(); // Monday=1, Sunday=7



        if (policy.equals("mon-sun")) {

            return true;

        } else if (policy.equals("mon-sat")) {

            return dayValue >= 1 && dayValue <= 6;

        } else if (policy.equals("mon-fri")) {

            return dayValue >= 1 && dayValue <= 5;

        }

        return false;

    }

}

