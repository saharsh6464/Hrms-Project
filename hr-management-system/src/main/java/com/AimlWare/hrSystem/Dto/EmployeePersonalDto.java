package com.AimlWare.hrSystem.Dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EmployeePersonalDto {
    private String name;
    private Date JoiningDate;
    private String gender;

}
