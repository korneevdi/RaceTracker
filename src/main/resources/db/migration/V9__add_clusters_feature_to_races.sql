-- Add column 'has_clusters' to 'races' table
ALTER TABLE races
ADD COLUMN has_clusters BOOLEAN;

-- Add data to existing races
UPDATE races r
SET has_clusters = (e.country <> 'Croatia')
FROM events e
WHERE r.event_id = e.id;

-- Set NOT NULL constraint
ALTER TABLE races
ALTER COLUMN has_clusters SET NOT NULL;
