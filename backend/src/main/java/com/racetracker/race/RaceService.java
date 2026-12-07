package com.racetracker.race;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class RaceService {

    private final RaceRepository raceRepository;

    public RaceService(RaceRepository raceRepository) {
        this.raceRepository = raceRepository;
    }

    public List<RaceResponse> findAll() {
        return raceRepository.findAllByOrderByStartTimeAsc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public RaceResponse findById(Long id) {
        Race race = raceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Race not found"
                ));

        return toResponse(race);
    }

    private RaceResponse toResponse(Race race) {
        return new RaceResponse(
                race.getId(),
                race.getName(),
                race.getLocation(),
                race.getStartTime(),
                race.getDistanceKm()
        );
    }
}
