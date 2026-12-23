package com.racetracker.participant;

public record ParticipantResponse(
        Long id,
        String firstName,
        String lastName,
        Sex sex,
        String club,
        String country
) {
}
