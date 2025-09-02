package com.sutherland.lms.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sutherland.lms.entity.PublicHolidays;
import com.sutherland.lms.repository.PublicHolidaysRepository;

@Service
public class PublicHolidaysServiceImpl implements PublicHolidaysService {

    private final PublicHolidaysRepository publicHolidaysRepository;

    @Autowired
    public PublicHolidaysServiceImpl(PublicHolidaysRepository publicHolidaysRepository) {
        this.publicHolidaysRepository = publicHolidaysRepository;
    }

    @Override
    public PublicHolidays addPublicHolidays(PublicHolidays publicHoliday) {
        System.out.println("Adding new public holiday: " + publicHoliday.getHolidayDetails());
        return publicHolidaysRepository.save(publicHoliday);
    }

    @Override
    public List<PublicHolidays> getAllHolidays() {
        System.out.println("Fetching all public holidays");
        return publicHolidaysRepository.findAll();
    }
}
