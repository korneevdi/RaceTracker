package com.racetracker.participant;

public final class ParticipantMapper {

    private ParticipantMapper() {
    }

    public static ParticipantResponse toResponse(Participant participant) {
        return new ParticipantResponse(
                participant.getId(),
                participant.getFirstName(),
                participant.getLastName(),
                participant.getSex(),
                participant.getClub(),
                participant.getCountry()
        );
    }
}
