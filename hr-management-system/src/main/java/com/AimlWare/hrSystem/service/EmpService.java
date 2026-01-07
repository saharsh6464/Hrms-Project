package com.AimlWare.hrSystem.service;
import com.AimlWare.hrSystem.Dto.EmployeeResponseDTO;
import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.repo.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class EmpService {
    @Autowired
    private EmployeeRepository repo;
    @Transactional
    public List<EmployeeResponseDTO> findAll() {
        List<EmployeeResponseDTO> list = new ArrayList<>();

        List<Employee> ans =  repo.findAll();

        for(Employee employee: ans){
            EmployeeResponseDTO x = new EmployeeResponseDTO();
            x.setId(employee.getId());

            x.setName(employee.getName());
            if (employee.getDepartment() != null) {
                x.setDepartment(employee.getDepartment().getName());
            } else {
                x.setDepartment("N/A");
            }

            if (employee.getRole() != null) {
                x.setRole(employee.getRole().getName());
            } else {
                x.setRole("N/A");
            }
            list.add(x);
        }
        return list;
    }
    public EmployeeResponseDTO  findById(Integer id) {
        Optional<Employee> employee =  repo.findById(id);
        EmployeeResponseDTO x = new EmployeeResponseDTO();
        if(employee.isPresent()) {
            x.setId(employee.get().getId());
            x.setName(employee.get().getName());
            x.setDepartment(employee.get().getDepartment().getName());
            x.setRole(employee.get().getRole().getName());
            return x;
        }else{
            return null;
        }
    }
    public Optional<Employee>  findByIdput(Integer id) {
       return repo.findById(id);
    }
    public Employee save(Employee employee) {
        return repo.save(employee);
    }
    public void deleteById(Integer id) {
        repo.deleteById(id);
    }
}
