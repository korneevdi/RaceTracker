package com.racetracker.registration;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @GetMapping("events/{eventId}/participants")
    public List<RegistrationResponse> findAllById(@PathVariable Long eventId) {
        return registrationService.findAllByEventId(eventId);
    }

    @PostMapping("races/{raceId}/registrations")
    @ResponseStatus(HttpStatus.CREATED)
    public RegistrationResponse register(
            @PathVariable Long raceId,
            @Valid @RequestBody RegistrationRequest registrationRequest
    ) {
        return registrationService.register(raceId, registrationRequest);
    }
}
