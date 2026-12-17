-- Add new column to the 'events' table
ALTER TABLE events
ADD COLUMN country VARCHAR(100);

-- Set values to the 'country' column
UPDATE events
SET country = TRIM(SPLIT_PART(location, ',', 2));

-- Remove country from the 'location' column
UPDATE events
SET location = TRIM(SPLIT_PART(location, ',', 1));

-- Set NOT NULL constraint to the 'country' column
ALTER TABLE events
ALTER COLUMN country SET NOT NULL;
