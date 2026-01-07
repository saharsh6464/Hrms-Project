package com.AimlWare.hrSystem.Dto;

import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeProjectDto {
    private Long employeeId;
    private Long projectId;
    private String roleInProject;
    private LocalDate assignedDate;
    private LocalDate removedDate;
}
