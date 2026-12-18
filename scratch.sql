-- UPDATE sessions
-- SET expires_at = 1797462000
-- WHERE token = 'Blah Blah Fake Token 2'
-- RETURNING *;

-- INSERT INTO sessions (token, user, expires_at)
-- VALUES ('Blah Blah Fake Token', 2, unixepoch('now') + 86400)
-- ON CONFLICT(token) DO UPDATE SET
--     expires_at = CASE unixepoch('now') > expires_at - 10800
--         WHEN true THEN unixepoch('now') + 86400
--         WHEN false THEN expires_at
--     END
-- RETURNING *;

SELECT * FROM recipes;
