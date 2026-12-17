-- Add descriptions for all existing events
UPDATE events
SET description = 'Description ' || name;
