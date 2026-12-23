-- Create participants table
CREATE TABLE participants
(
    id BIGSERIAL PRIMARY KEY,
    first_name   VARCHAR(100),
    last_name    VARCHAR(100),
    sex          VARCHAR(6),
    email        VARCHAR(255),
    club         VARCHAR(150),
    country      VARCHAR(50)
);

-- Add participants
INSERT INTO participants
    (first_name, last_name, sex, email, club, country)
VALUES
    ('Thomas', 'Müller', 'MALE', 'thomas.mueller@example.com', 'Berlin Runners', 'Germany'),
    ('Anna', 'Schmidt', 'FEMALE', 'anna.schmidt@example.com', 'Berlin Runners', 'Germany'),
    ('Michael', 'Weber', 'MALE', 'michael.weber@example.com', NULL, 'Germany'),
    ('Julia', 'Fischer', 'FEMALE', 'julia.fischer@example.com', 'Hamburg Running Club', 'Germany'),
    ('Erik', 'Andersson', 'MALE', 'erik.andersson@example.com', 'Stockholm Runners', 'Sweden'),
    ('Emma', 'Johansson', 'FEMALE', 'emma.johansson@example.com', NULL, 'Sweden'),
    ('Lucas', 'Martin', 'MALE', 'lucas.martin@example.com', 'Paris Running Club', 'France'),
    ('Sophie', 'Bernard', 'FEMALE', 'sophie.bernard@example.com', NULL, 'France'),
    ('James', 'Wilson', 'MALE', 'james.wilson@example.com', 'London Runners', 'United Kingdom'),
    ('Olivia', 'Taylor', 'FEMALE', 'olivia.taylor@example.com', NULL, 'United Kingdom'),
    ('Luka', 'Horvat', 'MALE', 'luka.horvat@example.com', 'Zagreb Trail Club', 'Croatia'),
    ('Ana', 'Kovac', 'FEMALE', 'ana.kovac@example.com', 'Zagreb Trail Club', 'Croatia'),
    ('Yuki', 'Tanaka', 'FEMALE', 'yuki.tanaka@example.com', 'Tokyo Runners', 'Japan'),
    ('Kenji', 'Sato', 'MALE', 'kenji.sato@example.com', NULL, 'Japan'),
    ('Rafael', 'Silva', 'MALE', 'rafael.silva@example.com', 'Rio Running Club', 'Brazil');

-- Set constraints to the participants table
ALTER TABLE participants
    ALTER COLUMN first_name SET NOT NULL,
    ALTER COLUMN last_name  SET NOT NULL,
    ALTER COLUMN sex SET NOT NULL,
    ALTER COLUMN email SET NOT NULL,
    ALTER COLUMN country SET NOT NULL,
    ADD CONSTRAINT uq_participant_email
        UNIQUE (email),
    ADD CONSTRAINT chk_participant_sex
        CHECK (sex IN ('MALE', 'FEMALE'));

-- Create registrations table
CREATE TABLE registrations
(
    id                    BIGSERIAL PRIMARY KEY,
    race_id               BIGINT,
    participant_id        BIGINT,
    registered_at         TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    bib_number            VARCHAR(8),
    status                VARCHAR(50) DEFAULT 'CONFIRMED',
    starting_wave         VARCHAR(5),
    estimated_finish_time INTERVAL
);

-- Add initial registrations
INSERT INTO registrations
    (race_id, participant_id, bib_number, status,
     starting_wave, estimated_finish_time)
VALUES
    -- Berlin 10K
    (1, 1, '1001', 'CONFIRMED', 'A', INTERVAL '38 minutes'),
    (1, 2, '1002', 'CONFIRMED', 'B', INTERVAL '45 minutes'),
    (1, 3, '1003', 'CONFIRMED', 'C', INTERVAL '55 minutes'),
    (1, 4, '1004', 'CONFIRMED', 'B', INTERVAL '48 minutes'),
    (1, 5, '1005', 'CONFIRMED', 'A', INTERVAL '36 minutes'),
    (1, 8, '1006', 'CONFIRMED', 'C', INTERVAL '1 hour 5 minutes'),

    -- Hamburg Half Marathon
    (2, 1, '2001', 'CONFIRMED', 'A', INTERVAL '1 hour 25 minutes'),
    (2, 4, '2002', 'CONFIRMED', 'B', INTERVAL '1 hour 45 minutes'),
    (2, 6, '2003', 'CONFIRMED', 'B', INTERVAL '1 hour 50 minutes'),
    (2, 9, '2004', 'CONFIRMED', 'A', INTERVAL '1 hour 30 minutes'),
    (2, 10, '2005', 'CONFIRMED', 'C', INTERVAL '2 hours 10 minutes'),

    -- Munich Marathon
    (3, 2, '3001', 'CONFIRMED', 'B', INTERVAL '3 hours 30 minutes'),
    (3, 5, '3002', 'CONFIRMED', 'A', INTERVAL '2 hours 55 minutes'),
    (3, 7, '3003', 'CONFIRMED', 'B', INTERVAL '3 hours 20 minutes'),
    (3, 9, '3004', 'CONFIRMED', 'C', INTERVAL '4 hours'),
    (3, 10, '3005', 'CONFIRMED', 'C', INTERVAL '4 hours 15 minutes'),

    -- Tokyo Marathon
    (4, 7, '4001', 'CONFIRMED', 'B', INTERVAL '3 hours 25 minutes'),
    (4, 13, '4002', 'CONFIRMED', 'A', INTERVAL '3 hours 5 minutes'),
    (4, 14, '4003', 'CONFIRMED', 'B', INTERVAL '3 hours 40 minutes'),

    -- Rio 20K
    (5, 8, '5001', 'CONFIRMED', 'C', INTERVAL '2 hours'),
    (5, 12, '5002', 'CONFIRMED', 'B', INTERVAL '1 hour 45 minutes'),
    (5, 15, '5003', 'CONFIRMED', 'A', INTERVAL '1 hour 20 minutes'),

    -- Tokyo 10K
    (6, 6, '6001', 'CONFIRMED', 'B', INTERVAL '48 minutes'),
    (6, 13, '6002', 'CONFIRMED', 'A', INTERVAL '40 minutes'),
    (6, 14, '6003', 'CONFIRMED', 'B', INTERVAL '46 minutes'),

    -- Zagreb Ultra Trail
    (7, 3, '7001', 'CONFIRMED', NULL, NULL),
    (7, 11, '7002', 'CONFIRMED', NULL, NULL),
    (7, 15, '7003', 'CONFIRMED', NULL, NULL),

    -- Zagreb Mini Trail
    (8, 11, '8001', 'CONFIRMED', NULL, NULL),
    (8, 12, '8002', 'CONFIRMED', NULL, NULL);

-- Add constraints to the registrations table
ALTER TABLE registrations
    ADD CONSTRAINT fk_registrations_race
        FOREIGN KEY (race_id) REFERENCES races(id),
    ADD CONSTRAINT fk_registrations_participant
        FOREIGN KEY (participant_id) REFERENCES participants(id),
    ADD CONSTRAINT uq_race_participant
        UNIQUE (race_id, participant_id),
    ADD CONSTRAINT uq_race_bib_number
        UNIQUE (race_id, bib_number),
    ADD CONSTRAINT chk_registration_status
        CHECK (status IN ('PENDING', 'CONFIRMED', 'CANCELLED')),
    ADD CONSTRAINT chk_estimated_finish_time
        CHECK (estimated_finish_time > INTERVAL '0 seconds'),
    ALTER COLUMN race_id SET NOT NULL,
    ALTER COLUMN participant_id SET NOT NULL,
    ALTER COLUMN registered_at SET NOT NULL,
    ALTER COLUMN status SET NOT NULL;
