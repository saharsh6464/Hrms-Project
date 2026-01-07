package com.AimlWare.hrSystem.controller;

import com.AimlWare.hrSystem.Dto.EmployeeProjectDto;
import com.AimlWare.hrSystem.model.EmployeeProject;
import com.AimlWare.hrSystem.service.EmployeeProjectService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employee-projects")
public class EmployeeProjectController {

    private final EmployeeProjectService employeeProjectService;

    // Use constructor injection
    public EmployeeProjectController(EmployeeProjectService employeeProjectService) {
        this.employeeProjectService = employeeProjectService;
    }

    @GetMapping
    public ResponseEntity<List<EmployeeProject>> getAllEmployeeProjects() {
        List<EmployeeProject> employeeProjects = employeeProjectService.getAllEmployeeProjects();
        return new ResponseEntity<>(employeeProjects, HttpStatus.OK);
    }

    // Endpoint to get a single assignment by its primary key ID
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeProject> getEmployeeProjectById(@PathVariable Long id) {
        return employeeProjectService.getEmployeeProjectById(id)
                .map(employeeProject -> new ResponseEntity<>(employeeProject, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // Corrected endpoint to get all assignments for a specific employeeId
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<EmployeeProject>> getEmployeeProjectsByEmployeeId(@PathVariable Long employeeId) {
        List<EmployeeProject> projects = employeeProjectService.getEmployeeProjectsByEmployeeId(employeeId);
        return new ResponseEntity<>(projects, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<EmployeeProject> createEmployeeProject(@RequestBody EmployeeProjectDto dto) {
        EmployeeProject newAssignment = employeeProjectService.createEmployeeProject(dto);
        return ResponseEntity.ok(newAssignment);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EmployeeProject> updateEmployeeProject(@PathVariable Long id, @RequestBody EmployeeProject employeeProjectDetails) {
        return employeeProjectService.updateEmployeeProject(id, employeeProjectDetails)
                .map(updatedEmployeeProject -> new ResponseEntity<>(updatedEmployeeProject, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployeeProject(@PathVariable Long id) {
        if (employeeProjectService.deleteEmployeeProject(id)) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<EmployeeProject>> getEmployeeProjectsByProjectId(@PathVariable Long projectId) {
        List<EmployeeProject> employeeProjects = employeeProjectService.getEmployeeProjectsByProjectId(projectId);
        return new ResponseEntity<>(employeeProjects, HttpStatus.OK);
    }

    @GetMapping("/employee/{employeeId}/project/{projectId}")
    public ResponseEntity<EmployeeProject> getEmployeeProjectByEmployeeIdAndProjectId(@PathVariable Long employeeId, @PathVariable Long projectId) {
        return employeeProjectService.getEmployeeProjectByEmployeeIdAndProjectId(employeeId, projectId)
                .map(employeeProject -> new ResponseEntity<>(employeeProject, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }
}