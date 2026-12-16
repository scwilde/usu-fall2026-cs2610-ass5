import type { User } from "./user.ts"


export type Session = {
  token: string | null,
  user: User,
}
