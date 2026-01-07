package com.AimlWare.hrSystem.service;
import com.AimlWare.hrSystem.model.Holiday;
import com.AimlWare.hrSystem.repo.HolidayRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HolidayService {

    @Autowired
    private HolidayRepository holidayRepository;

    public List<Holiday> getAllHolidays() {
        return holidayRepository.findAll();
    }

    public Optional<Holiday> getHolidayById(int id) {
        return holidayRepository.findById(id);
    }

    public Holiday saveHoliday(Holiday holiday) {
        return holidayRepository.save(holiday);
    }

    public void deleteHoliday(int id) {
        holidayRepository.deleteById(id);
    }
}
