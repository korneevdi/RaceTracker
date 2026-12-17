CREATE TABLE races
(
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(150) NOT NULL,
    location    VARCHAR(200) NOT NULL,
    start_time  TIMESTAMPTZ NOT NULL,
    distance_km NUMERIC(6, 3) NOT NULL
);
