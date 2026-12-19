package com.racetracker.race;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

public record RaceResponse(
        Long id,
        String name,
        OffsetDateTime startTime,
        BigDecimal distanceKm,
        Boolean hasClusters
) {
}
