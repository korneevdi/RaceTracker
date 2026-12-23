package com.racetracker.registration;

import com.racetracker.participant.ParticipantMapper;
import com.racetracker.race.RaceMapper;

public final class RegistrationMapper {

    public RegistrationMapper() {
    }

    public static RegistrationResponse toResponse(Registration registration) {
        return new RegistrationResponse(
                registration.getId(),
                RaceMapper.toResponse(registration.getRace()),
                ParticipantMapper.toResponse(registration.getParticipant()),
                registration.getRegisteredAt(),
                registration.getBibNumber(),
                registration.getStatus(),
                registration.getStartingWave(),
                registration.getEstimatedFinishTime()
        );
    }
}
