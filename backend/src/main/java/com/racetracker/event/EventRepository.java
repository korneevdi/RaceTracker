package com.racetracker.event;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    @Query("""
        SELECT e
        FROM Event e
        LEFT JOIN e.races r
        GROUP BY e
        ORDER BY MIN(r.startTime) ASC
        """)
    List<Event> findAllOrderByFirstRaceStartTime();
}
