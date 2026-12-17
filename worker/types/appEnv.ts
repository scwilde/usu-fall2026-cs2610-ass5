import type { Env as HonoEnv } from 'hono'
import type { Session } from '../models/session.ts'


type AssertEnv<T extends HonoEnv> = T
export type AppEnv = AssertEnv< {
  Bindings: CfEnv,
  Variables: { session: Session | undefined }
}>
