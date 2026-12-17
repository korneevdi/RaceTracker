package com.racetracker.race;

import com.racetracker.event.Event;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity
@Table(name = "races")
public class Race {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 150)
    private String name;

    @Column(name = "start_time", nullable = false)
    private OffsetDateTime startTime;

    @Column(name = "distance_km", nullable = false, precision = 6, scale = 3)
    private BigDecimal distanceKm;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;

    public Race() {
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public OffsetDateTime getStartTime() {
        return startTime;
    }

    public BigDecimal getDistanceKm() {
        return distanceKm;
    }

    public Event getEvent() {
        return event;
    }
}
