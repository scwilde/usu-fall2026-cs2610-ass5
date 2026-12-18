import { Hono } from 'hono'

import authMiddleware from './middlewares/authMiddleware.ts';
import type { AppEnv } from './types/appEnv.ts';
import authRoute from './routes/auth.ts';

const app = new Hono<AppEnv>()

app.use(authMiddleware)
app.route("/api/auth", authRoute)


export default app
