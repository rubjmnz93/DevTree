import express from 'express'
import cors from 'cors'
import request from 'supertest'
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'

const originalFrontendUrl = process.env.FRONTEND_URL

let app: ReturnType<typeof express>
let corsConfig: typeof import('../src/config/cors').corsConfig

beforeAll(async () => {
    process.env.FRONTEND_URL = 'http://localhost:5173'
    const config = await import('../src/config/cors')
    corsConfig = config.corsConfig
    app = (await import('../src/server')).default
}, 30000)

beforeEach(() => {
    process.env.FRONTEND_URL = 'http://localhost:5173'
})

afterEach(() => {
    if (originalFrontendUrl === undefined) {
        delete process.env.FRONTEND_URL
    } else {
        process.env.FRONTEND_URL = originalFrontendUrl
    }
})

const appWithCorsFromEnvironment = () => {
    const testApp = express()
    testApp.use(cors(corsConfig))
    return testApp
}

describe('CORS', () => {
    it('allows preflight requests from the local frontend', async () => {
        const response = await request(app)
            .options('/api/v1/auth/register')
            .set('Origin', 'http://localhost:5173')
            .set('Access-Control-Request-Method', 'POST')

        expect(response.status).toBe(204)
        expect(response.headers['access-control-allow-origin']).toBe(
            'http://localhost:5173',
        )
    })

    it('allows origins configured through FRONTEND_URL', async () => {
        process.env.FRONTEND_URL = 'https://devtree.example.com'
        const testApp = appWithCorsFromEnvironment()

        const response = await request(testApp)
            .options('/api/v1/auth/register')
            .set('Origin', 'https://devtree.example.com')
            .set('Access-Control-Request-Method', 'POST')

        expect(response.headers['access-control-allow-origin']).toBe(
            'https://devtree.example.com',
        )
    })

    it('allows requests without an Origin header', async () => {
        delete process.env.FRONTEND_URL

        const response = await request(app)
            .post('/api/v1/auth/register')
            .send({})

        expect(response.status).toBe(400)
    })

    it('does not allow requests from unknown origins', async () => {
        const response = await request(app)
            .get('/api/v1/auth/register')
            .set('Origin', 'https://unknown.example')

        expect(response.status).toBe(500)
        expect(response.headers['access-control-allow-origin']).toBeUndefined()
    })
})
