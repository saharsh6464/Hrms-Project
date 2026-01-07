package com.AimlWare.hrSystem.Dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginDto {
    private String jwt;
    private int employeeId;
    private String employeeName;
    private String Role;
}
