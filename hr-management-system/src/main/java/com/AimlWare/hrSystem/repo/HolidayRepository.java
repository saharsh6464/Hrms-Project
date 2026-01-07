package com.AimlWare.hrSystem.repo;

import com.AimlWare.hrSystem.model.Holiday;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Date;

@Repository
public interface HolidayRepository  extends JpaRepository<Holiday, Integer> {
    boolean existsByDate(Date date);
}
