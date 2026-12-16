import { Hono } from 'hono'

import authMiddleware from './middlewares/authMiddleware.ts';
import type { AppEnv } from './types/appEnv.ts';


const app = new Hono<AppEnv>()

app.use(authMiddleware)
app.get("/api/name", async (c) => {
  const session = c.get("session")
  if (session === undefined) {
    return c.json({ name: "None" })
  } else {
    return c.json({ name: session.user.username })
  }
})

export default app
