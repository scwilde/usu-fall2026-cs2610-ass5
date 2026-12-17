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
  return [new Uint8Array(bits), salt]
}
app.get("/api/me", async (c) => {
  const session = c.get("session")
  if (session === undefined) {
    throw new HTTPException(401, { message: "Not logged in" })
  } else {
    return c.json({ name: session.user.username })
  }
})
app.post("/api/register", async (c) => {
  const query = c.env.ass5_d1_dev.prepare(`
    INSERT INTO users (username, pw_hash, pw_salt)
    VALUES (?1, ?2, ?3)
    RETURNING id, username
  `)

  const { username, password } = await c.req.json() as {username: string, password: string}
  if (!username || !password) throw new HTTPException(400)
  const session = c.get("session")
  if (session) throw new HTTPException(403)

  const [pw_hash, salt] = await hash_password(password)

  const user = await query.bind(username, pw_hash, salt).first<User>()
  if (!user) throw new HTTPException(401, { message: "Registration failed" })

  c.set("session", { token: null, user })
})
// app.post("/api/login", async (c) => {
//   const query = c.env.ass5_d1_dev.prepare(`
//     SELECT id, username
//     FROM users
//     WHERE password = ?
//   `)
//
// })

export default app
