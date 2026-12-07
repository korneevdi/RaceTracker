package com.racetracker.race;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/races")
public class RaceController {

    private final RaceService raceService;

    public RaceController(RaceService raceService) {
        this.raceService = raceService;
    }

    @GetMapping
    public List<RaceResponse> findAll() {
        return raceService.findAll();
    }

    @GetMapping("/{id}")
    public RaceResponse findById(@PathVariable Long id) {
        return raceService.findById(id);
    }
}
