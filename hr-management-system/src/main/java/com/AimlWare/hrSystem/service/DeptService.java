package com.AimlWare.hrSystem.service;
import com.AimlWare.hrSystem.model.Department;
import com.AimlWare.hrSystem.repo.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DeptService {
    @Autowired
    private DepartmentRepository repo;
    public List<Department> findAll() {
        return repo.findAll();
    }
    public Optional<Department> findById(Integer id) {
        return repo.findById(id);
    }
    public Department save(Department department) {
        return repo.save(department);
    }
    public void deleteById(Integer id) {
        repo.deleteById(id);
    }
}
