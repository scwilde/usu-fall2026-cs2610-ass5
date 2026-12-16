-- Migration number: 0005 	 2026-12-15T20:10:15.032Z
-- Dummy guest user
INSERT INTO users DEFAULT VALUES;
-- Dummy credentialed user
INSERT INTO users (username, password, is_guest)
VALUES ('JohnDoe', 'password', false);
