import 'express-session'

//extend express-session types
//Add userId and role to session data
declare module 'express-session' {
  interface SessionData {
    userId: number
    role: string
  }
}
