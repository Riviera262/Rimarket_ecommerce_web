import express from 'express'
import 'dotenv/config'

import userRoutes from './modules/users/user.route.ts'
import sessionMiddleware from './config/session.ts'

const app = express()

app.use(express.json())
app.use(sessionMiddleware)

app.use('/api/user', userRoutes)

app.get('/', (req, res) => {
  res.json({
    message: 'Rimarket',
    version: '1.0.0',
    status: 'running',
  })
})

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  })
})

export default app
