package com.AimlWare.hrSystem.model;
import jakarta.persistence.*;
import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;


@Entity
@Table(name = "employee_projects")
@Data // Generates getters, setters, toString, equals, and hashCode
@NoArgsConstructor // Generates a no-argument constructor
@AllArgsConstructor // Generates a constructor with all fields
public class EmployeeProject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Assuming Employee entity exists, using Long for ID
    @Column(name = "employee_id", nullable = false)
    private Long employeeId;

    // Use ManyToOne to link to the Project entity
    @ManyToOne(fetch = FetchType.EAGER) // Fetch project details eagerly
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @Column(name = "role_in_project", nullable = false, length = 50) // e.g., Developer, QA, Manager
    private String roleInProject;

    @Column(name = "assigned_date", nullable = false)
    private LocalDate assignedDate;

    @Column(name = "removed_date")
    private LocalDate removedDate; // Nullable
}