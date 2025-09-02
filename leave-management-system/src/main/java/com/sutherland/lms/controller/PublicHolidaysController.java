package com.sutherland.lms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sutherland.lms.entity.PublicHolidays;
import com.sutherland.lms.service.PublicHolidaysService;

@RestController
@RequestMapping("/public-holidays")
@CrossOrigin(origins = "http://localhost:3000")
public class PublicHolidaysController {

    @Autowired
    private PublicHolidaysService publicHolidaysService;

    @PostMapping
    public ResponseEntity<PublicHolidays> createHoliday(@RequestBody PublicHolidays holiday) {
        PublicHolidays savedHoliday = publicHolidaysService.addPublicHolidays(holiday);
        return new ResponseEntity<>(savedHoliday, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<PublicHolidays>> getAllHolidays() {
        List<PublicHolidays> holidays = publicHolidaysService.getAllHolidays();
        return new ResponseEntity<>(holidays, HttpStatus.OK);
    }
}
