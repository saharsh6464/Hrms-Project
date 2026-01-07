package com.AimlWare.hrSystem.Dto;

import lombok.Data;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;

@Data
public class LeaveRequestDto {
    private String status;
    private String reason;
    private LocalDate startDate;
    private LocalDate endDate;
    private int approverId;
    private String leaveType;
}
