import app from './app.ts'
import 'dotenv/config'

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`RiMarket backend running on port: ${PORT}`)
  console.log(`📍 API: http://localhost:${PORT}`)
  console.log(`❤️  Health: http://localhost:${PORT}/health`)
})
