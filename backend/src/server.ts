import express from 'express'
import cors from 'cors'
import { corsConfig } from './config/cors'
import router from './router'

const app = express()

app.use(cors(corsConfig))
app.use(express.json())

// Routing
app.use('/api/v1', router)

export default app