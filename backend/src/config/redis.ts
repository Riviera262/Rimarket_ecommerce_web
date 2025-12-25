import { createClient } from 'redis'

const redisClient = createClient({
  url: process.env.REDIS_URL,
})

redisClient.connect().catch(console.error)

redisClient.on('connected', () => {
  console.log('Redis connected')
})

redisClient.on('error', (err) => {
  console.log('Redis error: ', err)
})

export default redisClient
