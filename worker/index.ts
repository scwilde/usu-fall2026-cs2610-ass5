import { Hono } from 'hono'

const app = new Hono()

app.get("/api/name", (c) => c.json({ name: "Hono :)" }))

export default app
