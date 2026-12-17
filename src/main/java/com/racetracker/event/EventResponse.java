package com.racetracker.event;

import com.racetracker.race.RaceResponse;

import java.util.List;

public record EventResponse(
        Long id,

        String name,

        String country,

        String location,

        String description,

        List<RaceResponse> races
) {
}
