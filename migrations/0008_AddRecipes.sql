-- Migration number: 0008 	 2026-12-18T15:29:47.021Z
CREATE TABLE recipes (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    servings REAL NOT NULL,
    CONSTRAINT no_negative_servings CHECK (servings >= 0)
);
