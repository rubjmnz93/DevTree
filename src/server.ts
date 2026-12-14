import express from 'express'
import router from './router'

const app = express()

// Routing
app.use('/api/v1', router)

export default app