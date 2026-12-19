package com.racetracker.event;

import com.racetracker.race.Race;
import com.racetracker.race.RaceResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.List;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    public List<EventResponse> findAll() {
        return eventRepository.findAllOrderByFirstRaceStartTime()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public EventResponse findById(Long id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Event not found"
                ));

        return toResponse(event);
    }

    private EventResponse toResponse(Event event) {
        List<RaceResponse> races = event.getRaces()
                .stream()
                .sorted(Comparator.comparing(
                        Race::getDistanceKm,
                        Comparator.reverseOrder()
                ))
                .map(race -> new RaceResponse(
                        race.getId(),
                        race.getName(),
                        race.getStartTime(),
                        race.getDistanceKm(),
                        race.getHasClusters()
                ))
                .toList();

        return new EventResponse(
                event.getId(),
                event.getName(),
                event.getCountry(),
                event.getLocation(),
                event.getDescription(),
                races
        );
    }
}
