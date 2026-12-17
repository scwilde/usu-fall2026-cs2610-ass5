import { Hono } from 'hono'

import authMiddleware from './middlewares/authMiddleware.ts';
import type { AppEnv } from './types/appEnv.ts';
import { HTTPException } from 'hono/http-exception';
import type { User } from './models/user.ts';


const app = new Hono<AppEnv>()

app.use(authMiddleware)

async function hash_password(password: string, salt = crypto.getRandomValues(new Uint8Array(16))) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  )
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 },
    key,
    256
  );
  return {
    pw_hash: new Uint8Array(bits).toBase64(),
    pw_salt: salt.toBase64(),
  }
}
app.get("/api/me", async (c) => {
  const session = c.get("session")
  if (session === undefined) {
    throw new HTTPException(401, { message: "Not logged in" })
  } else {
    return c.json({ username: session.user.username })
  }
})
app.post("/api/register", async (c) => {
  const query = c.env.ass5_d1_dev.prepare(`
    INSERT INTO users (username, pw_hash, pw_salt, is_guest)
    VALUES (?1, ?2, ?3, false)
    RETURNING id, username
  `)

  const { username, password } = await c.req.json() as {username: string, password: string}
  if (!username || !password) throw new HTTPException(400)
  if (c.get("session")) throw new HTTPException(403)

  const { pw_hash, pw_salt } = await hash_password(password)

  const user = await query.bind(username, pw_hash, pw_salt).first<User>()
  if (!user) throw new HTTPException(401, { message: "Registration failed" })

  c.set("session", { token: null, user })
  return c.json({})
})
app.post("/api/login", async (c) => {
  const query = c.env.ass5_d1_dev.prepare(`
    SELECT id, username, pw_hash, pw_salt
    FROM users
    WHERE username = ? AND is_guest = false
  `)

  const { username, password } = await c.req.json() as { username: string, password: string }
  if (!username || !password) throw new HTTPException(400)
  if (c.get("session")) throw new HTTPException(403)

  const row = await query
    .bind(username)
    .first<User & { pw_hash: string, pw_salt: string }>()
  if (!row) throw new HTTPException(401, { message: "Invalid username or password" })

  const { pw_hash } = await hash_password(password, Uint8Array.fromBase64(row.pw_salt))
  const matches = crypto.subtle.timingSafeEqual(
    Uint8Array.fromBase64(pw_hash),
    Uint8Array.fromBase64(row.pw_hash)
  )
  if (!matches) throw new HTTPException(401, { message: "Invalid username or password" })

  c.set("session", { token: null, user: { id: row.id, username: row.username } })
  return c.json({})
})
app.post("/api/logout", async (c) => {
  c.set("session", undefined)
  return c.json({})
})

export default app
