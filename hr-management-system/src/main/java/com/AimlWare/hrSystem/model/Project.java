package com.AimlWare.hrSystem.model;
import jakarta.persistence.*;
import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "projects")
@Data // Generates getters, setters, toString, equals, and hashCode
@NoArgsConstructor // Generates a no-argument constructor
@AllArgsConstructor // Generates a constructor with all fields
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "status", nullable = false, length = 20) // e.g., 'active', 'completed'
    private String status;

    // Assuming Department entity exists, but for simplicity, using Long for ID
    @Column(name = "department_id", nullable = false)
    private Long departmentId;

    // Assuming Employee entity exists for project manager, using Long for ID
    @Column(name = "project_manager_id")
    private Long projectManagerId;
}
