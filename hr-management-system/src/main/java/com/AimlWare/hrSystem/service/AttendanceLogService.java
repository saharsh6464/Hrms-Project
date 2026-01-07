package com.AimlWare.hrSystem.service;
import com.AimlWare.hrSystem.Dto.AttendanceLogDTO;
import com.AimlWare.hrSystem.model.AttendanceLog;
import com.AimlWare.hrSystem.repo.AttendanceLogRepository;
import com.AimlWare.hrSystem.repo.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;



@Service
public class AttendanceLogService {
    @Autowired private AttendanceLogRepository repo;
    @Autowired private EmployeeRepository emprepo;
    public List<AttendanceLogDTO> findAll() {
        List<AttendanceLogDTO> list = new ArrayList<>();
        List<AttendanceLog> ans = repo.findAll();

        for(AttendanceLog log : ans){
            AttendanceLogDTO obj = new AttendanceLogDTO();
            obj.setName(log.getEmployee().getName());
            obj.setCheckInTime(log.getCheckInTime());
            obj.setCheckOutTime(log.getCheckOutTime());
            obj.setWorkMode(log.getWorkMode());
            obj.setLocation(log.getLocation());
            obj.setDate(log.getDate());
            list.add(obj);
        }
    return list;
    }
    public Optional<AttendanceLog> findById(Integer id) {
        return repo.findById(id);
    }
    public AttendanceLog save(AttendanceLog log) {
        return repo.save(log);
    }

    public void deleteById(Integer id) {
        repo.deleteById(id);
    }
}
