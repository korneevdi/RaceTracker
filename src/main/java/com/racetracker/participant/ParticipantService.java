package com.racetracker.participant;

import org.springframework.stereotype.Service;

@Service
public class ParticipantService {

    private final ParticipantRepository participantRepository;

    public ParticipantService(ParticipantRepository participantRepository) {
        this.participantRepository = participantRepository;
    }

    public Participant findOrCreate(Participant participant) {

        return participantRepository
                .findByEmailIgnoreCase(participant.getEmail())
                .orElseGet(() -> participantRepository.save(participant));
    }
}
