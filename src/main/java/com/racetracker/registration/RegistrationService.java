package com.racetracker.registration;

import com.racetracker.participant.Participant;
import com.racetracker.participant.ParticipantService;
import com.racetracker.race.Race;
import com.racetracker.race.RaceRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Duration;
import java.util.List;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final RaceRepository raceRepository;
    private final ParticipantService participantService;

    public RegistrationService(
            RegistrationRepository registrationRepository,
            RaceRepository raceRepository,
            ParticipantService participantService) {
        this.registrationRepository = registrationRepository;
        this.raceRepository = raceRepository;
        this.participantService = participantService;
    }

    @Transactional(readOnly = true)
    public List<RegistrationResponse> findAllByEventId(Long eventId) {
        return registrationRepository.findAllByRaceEventId(eventId)
                .stream()
                .map(RegistrationMapper::toResponse)
                .toList();
    }

    @Transactional
    public RegistrationResponse register(Long raceId, RegistrationRequest registrationRequest) {

        Race race = raceRepository.findById(raceId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Race not found"
                ));

        Duration estimatedFinishTime = registrationRequest.estimatedFinishTime();

        if(race.getHasClusters() && estimatedFinishTime == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Estimated finish time required"
            );
        }

        if(!race.getHasClusters() && estimatedFinishTime != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Estimated finish time should not be present"
            );
        }

        if(estimatedFinishTime != null &&
                (estimatedFinishTime.isNegative() || estimatedFinishTime.isZero())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Estimated finish time should be positive"
            );
        }

        Participant participant = new Participant(
                registrationRequest.firstName(),
                registrationRequest.lastName(),
                registrationRequest.sex(),
                registrationRequest.email(),
                registrationRequest.club(),
                registrationRequest.country()
        );

        participant = participantService.findOrCreate(participant);

        if(registrationRepository.existsByRaceIdAndParticipantId(raceId, participant.getId())) {
            throw  new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This participant is already registered for this race"
            );
        }

        Registration registration = new Registration(race, participant, estimatedFinishTime);

        Registration savedRegistration = registrationRepository.save(registration);

        return RegistrationMapper.toResponse(savedRegistration);
    }
}
