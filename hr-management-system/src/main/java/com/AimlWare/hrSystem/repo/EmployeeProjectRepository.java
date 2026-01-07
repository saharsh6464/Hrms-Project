package com.AimlWare.hrSystem.repo;
import com.AimlWare.hrSystem.model.EmployeeProject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository interface for EmployeeProject entities.
 * Provides standard CRUD operations and custom query methods for EmployeeProjects.
 */
@Repository
public interface EmployeeProjectRepository extends JpaRepository<EmployeeProject, Long> {
    // Find all assignments for a specific employee
    List<EmployeeProject> findByEmployeeId(Long employeeId);

    // Find all assignments for a specific project
    List<EmployeeProject> findByProjectId(Long projectId);

    // Find a specific assignment for a given employee and project
    Optional<EmployeeProject> findByEmployeeIdAndProjectId(Long employeeId, Long projectId);
}
