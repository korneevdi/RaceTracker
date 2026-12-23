package com.racetracker.registration;

import com.racetracker.participant.ParticipantResponse;
import com.racetracker.race.RaceResponse;

import java.time.Duration;
import java.time.OffsetDateTime;

public record RegistrationResponse(
        Long id,
        RaceResponse race,
        ParticipantResponse participant,
        OffsetDateTime registeredAt,
        String bibNumber,
        RegistrationStatus status,
        String startingWave,
        Duration estimatedFinishTime
) {
}
