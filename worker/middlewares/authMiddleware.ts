import type { Context, MiddlewareHandler } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import type { AppEnv } from "../types/appEnv.ts";


type SessionRow = {
  session_token: string,
  user_id: number,
  user_username: string,
}

async function hashToken(token: string): Promise<string> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token))).toBase64()
}


async function processIngress(c: Context<AppEnv>) {
  const query = c.env.ass5_d1_dev.prepare(`
    SELECT
      s.token       AS session_token,
      u.id          AS user_id,
      u.username    AS user_username
    FROM sessions AS s
    LEFT JOIN users AS u ON s.user = u.id
    WHERE
      s.token = ?
      AND
      s.expires_at > unixepoch('now')
  `)

  const session_token = getCookie(c, "session-token")
  if (session_token === undefined) return

  const sessionRow = await query.bind(await hashToken(session_token)).first<SessionRow>()
  if (sessionRow === null) return

  c.set("session", {
    token: session_token,
    user: {
      id: sessionRow.user_id,
      username: sessionRow.user_username,
    }
  })
}

async function processEgress(c: Context<AppEnv>) {
  // TODO Magic NUmbers
  const query = c.env.ass5_d1_dev.prepare(`
    INSERT INTO sessions (token, user, expires_at)
    VALUES (?1, ?2, unixepoch('now') + 86400)
    ON CONFLICT(token) DO UPDATE SET
        expires_at = CASE unixepoch('now') > expires_at - 10800
            WHEN true THEN unixepoch('now') + 86400
            WHEN false THEN expires_at
        END
  `)

  const session = c.get("session")
  if (session === undefined) {
    deleteCookie(c, "session-token")
    return
  }
  console.log(session.user.username)
  if (session.token === null) {
    session.token = crypto.randomUUID()
  }

  console.log("before")
  await query.bind(await hashToken(session.token), session.user.id).run()
  console.log("after")
  setCookie(c, "session-token", session.token)
}

const authMiddleware: MiddlewareHandler<AppEnv> = async (c, next) => {
  await processIngress(c)

  await next()

  await processEgress(c)
}
export default authMiddleware
