package com.racetracker.registration;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {

    List<Registration> findAllByRaceEventId(Long eventId);

    boolean existsByRaceIdAndParticipantId(
            Long raceId,
            Long participantId
    );
}
