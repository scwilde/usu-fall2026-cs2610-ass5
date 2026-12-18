import { Hono } from 'hono'

import authMiddleware from './middlewares/authMiddleware.ts';
import type { AppEnv } from './types/appEnv.ts';
import authRoute from './routes/auth.ts';
import recipesRoute from './routes/recipes.ts';

const app = new Hono<AppEnv>()

app.use(authMiddleware)
app.route("/api/auth", authRoute)
app.route("/api/recipes", recipesRoute)

export default app
