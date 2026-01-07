package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.Dto.LeaveRequestDto;
import com.AimlWare.hrSystem.model.LeaveBalance;
import com.AimlWare.hrSystem.model.LeaveRequest; // Assuming DTOs are in a sub-package
import com.AimlWare.hrSystem.repo.LeaveRequestRepository;
import com.AimlWare.hrSystem.service.LeaveRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * REST Controller for managing leave requests.
 * Provides endpoints for creating, retrieving, updating, and managing the status of leave requests.
 */
@RestController
@RequestMapping("/api/leave-requests") // Using versioning in the API path is a good practice
public class LeaveRequestController {

    private final LeaveRequestService leaveRequestService;

    @Autowired
    public LeaveRequestController(LeaveRequestService leaveRequestService) {
        this.leaveRequestService = leaveRequestService;
    }
    @Autowired
    private LeaveRequestRepository repo;



    @GetMapping("employee/{id}")
    @Transactional(readOnly = true) // This prevents the Large Object error
    public List<LeaveRequestDto> findbyEmployee(@PathVariable("id") int id) {
        List<LeaveRequestDto> ans = new ArrayList<>();
        List<LeaveRequest> list = repo.findAllByEmployeeId(id);
        for(LeaveRequest x : list){
            LeaveRequestDto obj = new LeaveRequestDto();
            obj.setLeaveType(x.getLeaveType());
            obj.setStatus(x.getStatus());
            obj.setApproverId(x.getApprovedBy().getId());
            obj.setReason(x.getReason());
            obj.setStartDate(x.getStartDate());
            obj.setEndDate(x.getEndDate());
            ans.add(obj);
        }
        return ans;
    }


    @PostMapping
    public ResponseEntity<LeaveRequest> createLeaveRequest(@RequestBody LeaveRequest leaveRequest) {
        // In a real application, you would typically pass a LeaveRequestCreateDTO
        // and the service would handle creating the LeaveRequest entity.
        // Example: public ResponseEntity<LeaveRequestDTO> createLeaveRequest(@RequestBody LeaveRequestCreateDTO createDto)
        LeaveRequest newLeaveRequest = leaveRequestService.createLeaveRequest(leaveRequest);
        return new ResponseEntity<>(newLeaveRequest, HttpStatus.CREATED);
    }

    /**
     * Retrieves all leave requests.
     * Can be filtered by employee ID or status.
     *
     * @param employeeId Optional ID of the employee to filter by.
     * @param status     Optional status (e.g., PENDING, APPROVED, REJECTED) to filter by.
     * @return A list of leave requests.
     */


    @GetMapping
    public List<LeaveRequest> getLeaves () {
        List<LeaveRequest> list  = repo.findAll();
        return list;
    }

    /**
     * Retrieves a single leave request by its ID.
     *
     * @param id The ID of the leave request.
     * @return The found LeaveRequest or a 404 (Not Found) status.
     */
    @GetMapping("/{id}")
    public ResponseEntity<LeaveRequest> getLeaveRequestById(@PathVariable Integer id) {
        return leaveRequestService.findById(id)
                .map(ResponseEntity::ok) // If found, wrap in ResponseEntity.ok()
                .orElse(ResponseEntity.notFound().build()); // If not found, return 404
    }

    /**
     * Updates an existing leave request. Typically used by an employee to change details
     * before approval.
     *
     * @param id The ID of the leave request to update.
     * @param leaveRequestDetails The updated leave request data.
     * @return The updated LeaveRequest or a 404 status if not found.
     */
    @PutMapping("/{id}")
    public ResponseEntity<LeaveRequest> updateLeaveRequest(@PathVariable Integer id, @RequestBody LeaveRequest leaveRequestDetails) {
        // Again, using a DTO for the request body is recommended.
        try {
            LeaveRequest updatedRequest = leaveRequestService.updateLeaveRequest(id, leaveRequestDetails);
            return ResponseEntity.ok(updatedRequest);
        } catch (RuntimeException e) { // A more specific exception like ResourceNotFoundException is better
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Approves a leave request. This is a specific action, best handled by a PATCH or POST
     * @param id         The ID of the leave request to approve.
     * @param approverId The ID of the employee (manager) approving the request.
     * @return The updated LeaveRequest with status 'APPROVED'.
     */
    @PatchMapping("/{id}/approve")
    public ResponseEntity<LeaveRequest> approveLeaveRequest(@PathVariable Integer id, @RequestParam Integer approverId) {
        try {
            Optional<LeaveRequest> approvedRequest = leaveRequestService.approveLeaveRequest(approverId,id);
            if(approvedRequest.isPresent()) {
                return ResponseEntity.ok(approvedRequest.get());
            }
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
        return null;
    }

    /**
     * Rejects a leave request.
     *
     * @param id         The ID of the leave request to reject.
     * @param approverId The ID of the employee (manager) rejecting the request.
     * @return The updated LeaveRequest with status 'REJECTED'.
     */
    @PatchMapping("/{id}/reject")
    public ResponseEntity<LeaveRequest> rejectLeaveRequest(@PathVariable Integer id, @RequestParam Integer approverId) {
        try {
            Optional<LeaveRequest> rejectedRequest = leaveRequestService.rejectLeaveRequest(id, approverId);
            if(rejectedRequest.isPresent()) {
                return ResponseEntity.ok(rejectedRequest.get());
            }
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
        return null;
    }

    /**
     * Deletes a leave request.
     *
     * @param id The ID of the leave request to delete.
     * @return A 204 (No Content) status indicating successful deletion.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLeaveRequest(@PathVariable Integer id) {
        try {
            leaveRequestService.deleteLeaveRequest(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            // This could be because the resource was already deleted or never existed.
            return ResponseEntity.notFound().build();
        }
    }
}