package com.AimlWare.hrSystem.model;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "attendance_daily_summary")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceDaily {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;


    @Column(name = "date", nullable = false)
    private LocalDate date;

    @Column(name = "first_check_in")
    private LocalDateTime firstCheckIn;

    @Column(name = "last_check_out")
    private LocalDateTime lastCheckOut;

    @Column(name = "total_hours")
    private Double totalHours;

    @Column(name = "status", length = 20)
    private String status;

    @Column(name = "remarks", length = 255)
    private String remarks;
}
