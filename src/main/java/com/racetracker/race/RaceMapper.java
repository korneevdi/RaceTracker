package com.racetracker.race;

public final class RaceMapper {

    private RaceMapper() {
    }

    public static RaceResponse toResponse(Race race) {
        return new RaceResponse(
                race.getId(),
                race.getName(),
                race.getStartTime(),
                race.getDistanceKm(),
                race.getHasClusters()
        );
    }
}
