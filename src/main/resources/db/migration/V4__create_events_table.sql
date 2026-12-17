CREATE TABLE events
(
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(150) NOT NULL,
    location    VARCHAR(200) NOT NULL
);

INSERT INTO events (name, location)
VALUES
    ('Berlin 10K', 'Berlin, Germany'),
    ('Hamburg Half Marathon', 'Hamburg, Germany'),
    ('Munich Marathon', 'Munich, Germany'),
    ('Tokyo Marathon', 'Tokyo, Japan'),
    ('Rio 20K', 'Rio de Janeiro, Brasil'),
    ('Zagreb Ultra Trail', 'Zagreb, Croatia');

ALTER TABLE races
ADD COLUMN event_id BIGINT;

UPDATE races r
SET event_id = e.id
FROM events e
WHERE r.location = e.location;

ALTER TABLE races
ADD CONSTRAINT fk_event_id
    FOREIGN KEY (event_id) REFERENCES events(id),
ALTER COLUMN event_id SET NOT NULL,
DROP COLUMN location;
