package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.model.Holiday;
import com.AimlWare.hrSystem.service.HolidayService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/holidays")
public class HolidayController {

    @Autowired
    private HolidayService holidayService;

    // Get all holidays
    @GetMapping
    public ResponseEntity<List<Holiday>> getAllHolidays() {
        return ResponseEntity.ok(holidayService.getAllHolidays());
    }

    // Get holiday by ID
    @GetMapping("/{id}")
    public ResponseEntity<Holiday> getHolidayById(@PathVariable int id) {
        Optional<Holiday> holiday = holidayService.getHolidayById(id);
        return holiday.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Create a new holiday
    @PostMapping
    public ResponseEntity<Holiday> createHoliday(@RequestBody Holiday holiday) {
        Holiday savedHoliday = holidayService.saveHoliday(holiday);
        return ResponseEntity.ok(savedHoliday);
    }

    // Update an existing holiday
    @PutMapping("/{id}")
    public ResponseEntity<Holiday> updateHoliday(@PathVariable int id, @RequestBody Holiday updatedHoliday) {
        Optional<Holiday> existingHoliday = holidayService.getHolidayById(id);
        if (existingHoliday.isPresent()) {
            Holiday holiday = existingHoliday.get();
            holiday.setDate(updatedHoliday.getDate());
            holiday.setHolidayName(updatedHoliday.getHolidayName());
            return ResponseEntity.ok(holidayService.saveHoliday(holiday));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete a holiday
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHoliday(@PathVariable int id) {
        Optional<Holiday> existingHoliday = holidayService.getHolidayById(id);
        if (existingHoliday.isPresent()) {
            holidayService.deleteHoliday(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
