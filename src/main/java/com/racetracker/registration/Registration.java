package com.racetracker.registration;

import com.racetracker.participant.Participant;
import com.racetracker.race.Race;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Duration;
import java.time.OffsetDateTime;

@Entity
@Table(name = "registrations")
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "race_id", nullable = false)
    private Race race;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "participant_id", nullable = false)
    private Participant participant;

    @CreationTimestamp
    @Column(name = "registered_at", nullable = false, updatable = false)
    private OffsetDateTime registeredAt;

    @Column(name = "bib_number", length = 8)
    private String bibNumber;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    private RegistrationStatus status = RegistrationStatus.CONFIRMED;

    @Column(name = "starting_wave", length = 5)
    private String startingWave;

    @JdbcTypeCode(SqlTypes.INTERVAL_SECOND)
    @Column(name = "estimated_finish_time")
    private Duration estimatedFinishTime;

    public Registration(){
    }

    public Registration(
            Race race,
            Participant participant,
            Duration estimatedFinishTime
    ) {
        this.race = race;
        this.participant = participant;
        this.estimatedFinishTime = estimatedFinishTime;
    }

    public Long getId() {
        return id;
    }

    public Race getRace() {
        return race;
    }

    public Participant getParticipant() {
        return participant;
    }

    public OffsetDateTime getRegisteredAt() {
        return registeredAt;
    }

    public String getBibNumber() {
        return bibNumber;
    }

    public RegistrationStatus getStatus() {
        return status;
    }

    public String getStartingWave() {
        return startingWave;
    }

    public Duration getEstimatedFinishTime() {
        return estimatedFinishTime;
    }
}
