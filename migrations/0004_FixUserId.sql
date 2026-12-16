-- Migration number: 0004 	 2026-12-15T17:34:32.332Z
-- Migration number: 0003 	 2026-12-15T13:42:07.939Z
PRAGMA defer_foreign_keys = on;

CREATE TABLE users_migration (
    id INTEGER PRIMARY KEY,
    username TEXT,
    password TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_guest BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT not_guest_requires_credentials CHECK (
        is_guest = true
        OR
        is_guest = false AND username NOT NULL AND password NOT NULL
    )
);

DROP TABLE users;
ALTER TABLE users_migration RENAME TO users;
