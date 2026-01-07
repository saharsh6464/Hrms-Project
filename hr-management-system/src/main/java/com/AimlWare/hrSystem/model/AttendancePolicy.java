package com.AimlWare.hrSystem.model;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * Defines attendance policies for departments.
 */

@Entity
@Table(name = "attendance_policies")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttendancePolicy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "department_id")
    private Department department;

    @Column(name = "policy_type", length = 20)
    private String policyType;

    @Column(name = "working_days", length = 50)
    private String workingDays;

    @Column(name = "min_hours_per_day")
    private Integer minHoursPerDay;
}


