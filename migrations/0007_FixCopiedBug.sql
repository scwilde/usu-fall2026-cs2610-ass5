-- Migration number: 0007 	 2026-12-17T17:12:36.932Z
-- Migration number: 0006 	 2026-12-17T16:16:51.401Z
PRAGMA defer_foreign_keys = on;

CREATE TABLE users_migration (
    id INTEGER PRIMARY KEY,
    username TEXT UNIQUE,
    pw_hash TEXT,
    pw_salt TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_guest BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT not_guest_requires_credentials CHECK (
        is_guest = true
        OR
        is_guest = false AND username NOT NULL AND pw_hash NOT NULL AND pw_salt NOT NULL
    )
);

INSERT INTO users_migration (id, username, pw_hash, pw_salt, created_at, is_guest)
SELECT id, username, 'dummypw', 'dummysalt', created_at, is_guest FROM users;

DROP TABLE users;
ALTER TABLE users_migration RENAME TO users;
