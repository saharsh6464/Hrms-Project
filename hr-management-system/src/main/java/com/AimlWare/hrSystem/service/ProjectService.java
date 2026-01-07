package com.AimlWare.hrSystem.service;
import com.AimlWare.hrSystem.model.Project;
import com.AimlWare.hrSystem.repo.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

/**
 * Service class for managing Project entities.
 * Provides business logic for Project operations.
 */
@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    /**
     * Retrieves all projects.
     * @return A list of all projects.
     */
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    /**
     * Retrieves a project by its ID.
     * @param id The ID of the project.
     * @return An Optional containing the Project if found, otherwise empty.
     */
    public Optional<Project> getProjectById(Long id) {
        return projectRepository.findById(id);
    }

    /**
     * Creates a new project.
     * @param project The project entity to be created.
     * @return The created project.
     */
    public Project createProject(Project project) {
        // Add any business logic before saving, e.g., validation
        project.setStartDate(LocalDate.now()); // Example: Set start date on creation
        project.setStatus("active"); // Example: Default status
        return projectRepository.save(project);
    }

    /**
     * Updates an existing project.
     * @param id The ID of the project to update.
     * @param projectDetails The project entity with updated details.
     * @return An Optional containing the updated Project if found, otherwise empty.
     */
    public Optional<Project> updateProject(Long id, Project projectDetails) {
        return projectRepository.findById(id).map(existingProject -> {
            existingProject.setName(projectDetails.getName());
            existingProject.setDescription(projectDetails.getDescription());
            existingProject.setEndDate(projectDetails.getEndDate());
            existingProject.setStatus(projectDetails.getStatus());
            existingProject.setDepartmentId(projectDetails.getDepartmentId());
            existingProject.setProjectManagerId(projectDetails.getProjectManagerId());
            return projectRepository.save(existingProject);
        });
    }

    /**
     * Deletes a project by its ID.
     * @param id The ID of the project to delete.
     * @return true if the project was deleted, false otherwise.
     */
    public boolean deleteProject(Long id) {
        if (projectRepository.existsById(id)) {
            projectRepository.deleteById(id);
            return true;
        }
        return false;
    }

    /**
     * Finds projects by their status.
     * @param status The status of the projects.
     * @return A list of projects matching the given status.
     */
    public List<Project> getProjectsByStatus(String status) {
        return projectRepository.findByStatus(status);
    }

    /**
     * Finds projects by department ID.
     * @param departmentId The ID of the department.
     * @return A list of projects belonging to the specified department.
     */
    public List<Project> getProjectsByDepartmentId(Long departmentId) {
        return projectRepository.findByDepartmentId(departmentId);
    }

    /**
     * Finds projects by project manager ID.
     * @param projectManagerId The ID of the project manager.
     * @return A list of projects managed by the specified project manager.
     */
    public List<Project> getProjectsByProjectManagerId(Long projectManagerId) {
        return projectRepository.findByProjectManagerId(projectManagerId);
    }
}