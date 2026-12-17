import express from 'express'
import cors from 'cors'
import { corsConfig } from './config/cors'
import router from './router'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from './config/swagger'

const app = express()

app.get('/swagger.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.send(swaggerSpec)
})

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.use(cors(corsConfig))
app.use(express.json())

// Routing
app.use('/api/v1', router)

export default app