package com.AimlWare.hrSystem.service;

import com.AimlWare.hrSystem.Dto.EmployeeProjectDto;
import com.AimlWare.hrSystem.model.EmployeeProject;
import com.AimlWare.hrSystem.model.Project;
import com.AimlWare.hrSystem.repo.EmployeeProjectRepository;
import com.AimlWare.hrSystem.repo.ProjectRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeProjectService {
    private final EmployeeProjectRepository employeeProjectRepository;
    private final ProjectRepository projectRepository;

    // Use constructor injection instead of @Autowired field injection
    public EmployeeProjectService(EmployeeProjectRepository employeeProjectRepository, ProjectRepository projectRepository) {
        this.employeeProjectRepository = employeeProjectRepository;
        this.projectRepository = projectRepository;
    }

    public List<EmployeeProject> getAllEmployeeProjects() {
        return employeeProjectRepository.findAll();
    }

    // New method for fetching a single EmployeeProject by its primary key ID
    public Optional<EmployeeProject> getEmployeeProjectById(Long id) {
        return employeeProjectRepository.findById(id);
    }

    public EmployeeProject createEmployeeProject(EmployeeProjectDto dto) {
        Project project = projectRepository.findById(dto.getProjectId())
                .orElseThrow(() -> new EntityNotFoundException("Project not found with id: " + dto.getProjectId()));

        EmployeeProject employeeProject = new EmployeeProject();
        employeeProject.setEmployeeId(dto.getEmployeeId());
        employeeProject.setProject(project);
        employeeProject.setRoleInProject(dto.getRoleInProject());
        employeeProject.setAssignedDate(dto.getAssignedDate());
        employeeProject.setRemovedDate(dto.getRemovedDate());

        return employeeProjectRepository.save(employeeProject);
    }

    public Optional<EmployeeProject> updateEmployeeProject(Long id, EmployeeProject employeeProjectDetails) {
        return employeeProjectRepository.findById(id).map(existingAssignment -> {
            existingAssignment.setEmployeeId(employeeProjectDetails.getEmployeeId());
            existingAssignment.setProject(employeeProjectDetails.getProject());
            existingAssignment.setRoleInProject(employeeProjectDetails.getRoleInProject());
            existingAssignment.setAssignedDate(employeeProjectDetails.getAssignedDate());
            existingAssignment.setRemovedDate(employeeProjectDetails.getRemovedDate());
            return employeeProjectRepository.save(existingAssignment);
        });
    }

    public boolean deleteEmployeeProject(Long id) {
        if (employeeProjectRepository.existsById(id)) {
            employeeProjectRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public List<EmployeeProject> getEmployeeProjectsByEmployeeId(Long employeeId) {
        return employeeProjectRepository.findByEmployeeId(employeeId);
    }

    public List<EmployeeProject> getEmployeeProjectsByProjectId(Long projectId) {
        return employeeProjectRepository.findByProjectId(projectId);
    }

    public Optional<EmployeeProject> getEmployeeProjectByEmployeeIdAndProjectId(Long employeeId, Long projectId) {
        return employeeProjectRepository.findByEmployeeIdAndProjectId(employeeId, projectId);
    }
}