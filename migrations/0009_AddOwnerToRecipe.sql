-- Migration number: 0009 	 2026-12-18T20:57:41.929Z
ALTER TABLE recipes
ADD COLUMN owned_by INTEGER REFERENCES users(id);
