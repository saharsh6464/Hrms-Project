package com.AimlWare.hrSystem.repo;

import com.AimlWare.hrSystem.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository interface for Project entities.
 * Provides standard CRUD operations and custom query methods for Projects.
 */
@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    /**
     * Finds projects by their status.
     * @param status The status of the projects (e.g., "active", "completed").
     * @return A list of projects matching the given status.
     */
    List<Project> findByStatus(String status);

    /**
     * Finds projects by the ID of the department they belong to.
     * @param departmentId The ID of the department.
     * @return A list of projects associated with the given department ID.
     */
    List<Project> findByDepartmentId(Long departmentId);

    /**
     * Finds projects by the ID of their project manager.
     * @param projectManagerId The ID of the project manager.
     * @return A list of projects managed by the given project manager ID.
     */
    List<Project> findByProjectManagerId(Long projectManagerId);
}
