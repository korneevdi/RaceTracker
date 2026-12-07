package com.racetracker.race;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

public record RaceResponse(
        Long id,
        String name,
        String location,
        OffsetDateTime startTime,
        BigDecimal distanceKm
) {
}
