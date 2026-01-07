    package com.AimlWare.hrSystem.service;

    import com.AimlWare.hrSystem.model.Employee;
    import com.AimlWare.hrSystem.model.LeaveBalance;
    import com.AimlWare.hrSystem.model.LeaveRequest;
    import com.AimlWare.hrSystem.repo.LeaveBalanceRepository;
    import com.AimlWare.hrSystem.repo.LeaveRequestRepository;
    import com.AimlWare.hrSystem.repo.EmployeeRepository;
    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.stereotype.Service;
    import org.springframework.transaction.annotation.Transactional;

    import java.time.LocalDate;
    import java.time.temporal.ChronoUnit;
    import java.util.List;
    import java.util.Optional;

    @Service
    public class LeaveRequestService {

        @Autowired
        private LeaveRequestRepository leaveRequestRepository;

        @Autowired
        private LeaveBalanceRepository leaveBalrepo;
        @Autowired
        private EmployeeRepository employeeRepository; // Needed to link employees

        private int calculateRequestedDays(LocalDate startDate, LocalDate endDate) {
            return (int) ChronoUnit.DAYS.between(startDate, endDate) + 1;
        }
        /**
         * Creates a new leave request and sets its initial status to PENDING.
         */
        @Transactional
        public LeaveRequest createLeaveRequest(LeaveRequest request) {
            // Ensure the employee exists
            Employee employee = employeeRepository.findById(request.getEmployee().getId())
                    .orElseThrow(() -> new IllegalArgumentException("Employee not found with id: " + request.getEmployee().getId()));

            request.setEmployee(employee);
            request.setStatus("PENDING"); // Business rule: All new requests are pending
            request.setApprovedBy(null);
            return leaveRequestRepository.save(request);
        }

        /**
         * Finds a leave request by its ID.
         */
        public Optional<LeaveRequest> findById(Integer id) {
            return leaveRequestRepository.findById(id);
        }

        /**
         * Finds all leave requests based on optional criteria.
         */
        public List<LeaveRequest> findAllByCriteria(Optional<Integer> employeeId, Optional<String> status) {
            return leaveRequestRepository.findAllByCriteria(employeeId.orElse(null), status.orElse(null));
        }

        /**
         * Approves a leave request.
         */
        @Transactional
        public Optional<LeaveRequest> approveLeaveRequest(Integer approverId,Integer requestId ) {
            Optional<LeaveRequest> optionalLeaveRequest = findById(requestId);
            Optional<Employee> optionalApprover = employeeRepository.findById(approverId);


            if(!optionalApprover.isPresent()){
                System.out.println(optionalApprover.get().toString());
                System.out.println("Approver not found");
            }

            if(!optionalLeaveRequest.isPresent()){
                System.out.println("leave not found"+ requestId);
            }
            if (optionalLeaveRequest.isPresent() && optionalApprover.isPresent()) {


                LeaveRequest leaveRequest = optionalLeaveRequest.get();
                Employee approver = optionalApprover.get();

                if (!"Approved".equals(leaveRequest.getStatus()) && !"Rejected".equals(leaveRequest.getStatus())) {
                    leaveRequest.setStatus("Approved");
                    leaveRequest.setApprovedBy(approver);
                    LocalDate startDate = optionalLeaveRequest.get().getStartDate();
                    LocalDate endDate = optionalLeaveRequest.get().getEndDate();

                    int daystoDeduct = calculateRequestedDays(startDate,endDate);
                    System.out.println("");
                    System.out.println("");

                    Optional<LeaveBalance> obj  = leaveBalrepo.findByEmployeeIdAndLeaveType(approverId, leaveRequest.getLeaveType());

                     if(obj.isPresent()){
                     System.out.println("Leave Balance of THat employee and leaveType"+obj.get());
                        int newUsed = obj.get().getUsed() + daystoDeduct;
                        obj.get().setUsed(newUsed);
                        Double rem =   obj.get().getRemaining();
                        rem -= daystoDeduct;
                        obj.get().setRemaining(rem);
                        leaveBalrepo.save(obj.get());
                        System.out.println("Leave Balance Updated");
                    }

                    return Optional.of(leaveRequestRepository.save(leaveRequest));
                } else {
                    System.out.println("Leave request " + requestId + " is already " + leaveRequest.getStatus() + ". Cannot approve again.");
                    return Optional.empty();
                }
            }
            // If either the leave request or the approver is not found
            System.out.println("Leave request " + requestId + " or approver " + approverId + " not found.");
            return Optional.empty();
        }

        /**
         * Rejects a leave request.
         */

        public Optional<LeaveRequest> rejectLeaveRequest(Integer requestId, Integer approverId) {
            Optional<LeaveRequest> optionalLeaveRequest =  leaveRequestRepository.findById(requestId);
//            LeaveRequestService employeeRepository;
            Optional<Employee> optionalApprover = employeeRepository.findById(approverId);

            if (optionalLeaveRequest.isPresent() && optionalApprover.isPresent()) {
                LeaveRequest leaveRequest = optionalLeaveRequest.get();
                Employee approver = optionalApprover.get();

                // Only reject if the status is not already "Approved" or "Rejected"
                if (!"Approved".equals(leaveRequest.getStatus()) && !"Rejected".equals(leaveRequest.getStatus())) {
                    leaveRequest.setStatus("Rejected");
                    leaveRequest.setApprovedBy(approver);
                    return Optional.of(leaveRequestRepository.save(leaveRequest));
                } else {
                    // Log or handle the case where the leave request is already processed
                    System.out.println("Leave request " + requestId + " is already " + leaveRequest.getStatus() + ". Cannot reject again.");
                    return Optional.empty();
                }
            }
            // If either the leave request or the approver is not found
            System.out.println("Leave request " + requestId + " or approver " + approverId + " not found.");
            return Optional.empty();
        }

        /**
         * Updates the details of a leave request.
         */
        @Transactional
        public LeaveRequest updateLeaveRequest(Integer id, LeaveRequest requestDetails) {
            LeaveRequest existingRequest = leaveRequestRepository.findById(id)
                    .orElseThrow(() -> new IllegalArgumentException("LeaveRequest not found with id: " + id));

            // Update fields
            existingRequest.setStartDate(requestDetails.getStartDate());
            existingRequest.setEndDate(requestDetails.getEndDate());
            existingRequest.setLeaveType(requestDetails.getLeaveType());
            existingRequest.setReason(requestDetails.getReason());

            return leaveRequestRepository.save(existingRequest);
        }

        /**
         * Deletes a leave request by its ID.
         */
        public void deleteLeaveRequest(Integer id) {
            if (!leaveRequestRepository.existsById(id)) {
                throw new IllegalArgumentException("LeaveRequest not found with id: " + id);
            }
            leaveRequestRepository.deleteById(id);
        }
    }