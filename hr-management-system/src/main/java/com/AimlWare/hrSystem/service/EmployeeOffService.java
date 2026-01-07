package com.AimlWare.hrSystem.service;

import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.model.EmployeeOffDay;
import com.AimlWare.hrSystem.repo.EmployeeOffDayRepository;
import com.AimlWare.hrSystem.repo.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeOffService {
    @Autowired
    private EmployeeOffDayRepository repo;

    @Autowired
    private EmployeeRepository empRepo;

    public List<EmployeeOffDay> findAll() {
        return repo.findAll();
    }

    public List<EmployeeOffDay> findByEmpId(Integer id) {
        return repo.findAllByEmployee_Id(id);
    }

    public EmployeeOffDay save(EmployeeOffDay offDay) {
        return repo.save(offDay);
    }

    public void deleteById(Integer id) {
        repo.deleteById(id);
    }
    public List<EmployeeOffDay> saveEmployeeOffDays(List<EmployeeOffDay> offDays) {
        return offDays.stream().map(offDay -> {
            if (offDay.getEmployee() == null || offDay.getEmployee().getId() == null) {
                throw new IllegalArgumentException("Employee ID is required");
            }

            int empId = offDay.getEmployee().getId();
            Employee employee = empRepo.findById(empId)
                    .orElseThrow(() -> new RuntimeException("Employee not found: " + empId));

            offDay.setEmployee(employee); // set managed entity
            return repo.save(offDay);
        }).toList();
    }

}
