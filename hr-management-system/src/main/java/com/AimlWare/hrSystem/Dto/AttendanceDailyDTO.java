package com.AimlWare.hrSystem.Dto;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class AttendanceDailyDTO {
    private String name;
    private LocalDateTime firstCheckIn;
    private LocalDateTime lastCheckOut;
    private LocalDate date;
    private Double totalHours;
    private String remarks;
}
