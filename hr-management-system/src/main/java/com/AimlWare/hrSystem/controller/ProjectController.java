package com.AimlWare.hrSystem.controller;


import com.AimlWare.hrSystem.model.Project;
import com.AimlWare.hrSystem.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for managing Project resources.
 * Handles HTTP requests related to Project operations.
 */
@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService projectService;

    @Autowired
    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    /**
     * Retrieves all projects.
     * GET /api/projects
     * @return A ResponseEntity containing a list of projects and HTTP status OK.
     */
    @GetMapping
    public ResponseEntity<List<Project>> getAllProjects() {
        List<Project> projects = projectService.getAllProjects();
        return new ResponseEntity<>(projects, HttpStatus.OK);
    }

    /**
     * Retrieves a project by its ID.
     * GET /api/projects/{id}
     * @param id The ID of the project to retrieve.
     * @return A ResponseEntity containing the project if found, or HTTP status NOT_FOUND.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Project> getProjectById(@PathVariable Long id) {
        return projectService.getProjectById(id)
                .map(project -> new ResponseEntity<>(project, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Creates a new project.
     * POST /api/projects
     * @param project The project details to create.
     * @return A ResponseEntity containing the created project and HTTP status CREATED.
     */
    @PostMapping
    public ResponseEntity<Project> createProject(@RequestBody Project project) {
        Project createdProject = projectService.createProject(project);
        return new ResponseEntity<>(createdProject, HttpStatus.CREATED);
    }

    /**
     * Updates an existing project.
     * PUT /api/projects/{id}
     * @param id The ID of the project to update.
     * @param projectDetails The updated project details.
     * @return A ResponseEntity containing the updated project if found, or HTTP status NOT_FOUND.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Project> updateProject(@PathVariable Long id, @RequestBody Project projectDetails) {
        return projectService.updateProject(id, projectDetails)
                .map(updatedProject -> new ResponseEntity<>(updatedProject, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Deletes a project by its ID.
     * DELETE /api/projects/{id}
     * @param id The ID of the project to delete.
     * @return A ResponseEntity with HTTP status NO_CONTENT if deleted, or NOT_FOUND.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        if (projectService.deleteProject(id)) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    /**
     * Retrieves projects by status.
     * GET /api/projects/status/{status}
     * @param status The status of the projects to retrieve.
     * @return A ResponseEntity containing a list of projects and HTTP status OK.
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Project>> getProjectsByStatus(@PathVariable String status) {
        List<Project> projects = projectService.getProjectsByStatus(status);
        return new ResponseEntity<>(projects, HttpStatus.OK);
    }

    /**
     * Retrieves projects by department ID.
     * GET /api/projects/department/{departmentId}
     * @param departmentId The ID of the department.
     * @return A ResponseEntity containing a list of projects and HTTP status OK.
     */
    @GetMapping("/department/{departmentId}")
    public ResponseEntity<List<Project>> getProjectsByDepartmentId(@PathVariable Long departmentId) {
        List<Project> projects = projectService.getProjectsByDepartmentId(departmentId);
        return new ResponseEntity<>(projects, HttpStatus.OK);
    }

    /**
     * Retrieves projects by project manager ID.
     * GET /api/projects/manager/{projectManagerId}
     * @param projectManagerId The ID of the project manager.
     * @return A ResponseEntity containing a list of projects and HTTP status OK.
     */
    @GetMapping("/manager/{projectManagerId}")
    public ResponseEntity<List<Project>> getProjectsByProjectManagerId(@PathVariable Long projectManagerId) {
        List<Project> projects = projectService.getProjectsByProjectManagerId(projectManagerId);
        return new ResponseEntity<>(projects, HttpStatus.OK);
    }
}