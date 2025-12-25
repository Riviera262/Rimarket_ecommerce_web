import session from 'express-session'
import { RedisStore } from 'connect-redis'
import redisClient from './redis.ts'

const redisStore = new RedisStore({
  client: redisClient,
  prefix: 'session:',
})

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET!,
  resave: false,
  saveUninitialized: false,
  store: redisStore,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24, //24 hours
    httpOnly: true,
    secure: false, //true khi production + HTTPS
  },
})

export default sessionMiddleware
