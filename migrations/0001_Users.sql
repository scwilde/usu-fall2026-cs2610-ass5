-- Migration number: 0001 	 2026-12-15T12:49:53.730Z
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username TEXT,
    password TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_guest BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT not_guest_requires_credentials CHECK (
        is_guest = false
        OR
        is_guest = true AND username NOT NULL AND password NOT NULL
    )
);
