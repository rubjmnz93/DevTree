import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
    findOne: vi.fn(),
    comparePassword: vi.fn(),
    generateJWT: vi.fn(),
}))

vi.mock('../../src/models/User', () => ({
    default: { findOne: mocks.findOne },
}))

vi.mock('../../src/utils/auth', () => ({
    comparePassword: mocks.comparePassword,
}))

vi.mock('../../src/utils/jwt', () => ({
    generateJWT: mocks.generateJWT,
}))

import app from '../../src/server'

const credentials = {
    email: 'user@example.com',
    password: 'secret1',
}

describe('POST /api/v1/auth/login', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('rejects invalid login data without accessing the database', async () => {
        const response = await request(app)
            .post('/api/v1/auth/login')
            .send({
                email: 'not-an-email',
                password: '',
            })

        expect(response.status).toBe(400)
        expect(response.body.errors).toEqual([
            expect.objectContaining({
                path: 'email',
                msg: 'Please provide a valid email',
            }),
            expect.objectContaining({
                path: 'password',
                msg: 'Password is required',
            }),
        ])
        expect(mocks.findOne).not.toHaveBeenCalled()
        expect(mocks.comparePassword).not.toHaveBeenCalled()
    })

    it('rejects an unknown email', async () => {
        mocks.findOne.mockResolvedValueOnce(null)

        const response = await request(app)
            .post('/api/v1/auth/login')
            .send(credentials)

        expect(response.status).toBe(401)
        expect(response.body).toEqual({ error: 'User or password is incorrect' })
        expect(mocks.findOne).toHaveBeenCalledWith({ email: credentials.email })
        expect(mocks.comparePassword).not.toHaveBeenCalled()
    })

    it('rejects an incorrect password', async () => {
        mocks.findOne.mockResolvedValueOnce({ password: 'hashed-password' })
        mocks.comparePassword.mockResolvedValueOnce(false)

        const response = await request(app)
            .post('/api/v1/auth/login')
            .send(credentials)

        expect(response.status).toBe(401)
        expect(response.body).toEqual({ error: 'User or password is incorrect' })
        expect(mocks.comparePassword).toHaveBeenCalledWith(
            credentials.password,
            'hashed-password',
        )
    })

    it('logs in a user with valid credentials', async () => {
        mocks.findOne.mockResolvedValueOnce({ id: 'user-id', password: 'hashed-password' })
        mocks.comparePassword.mockResolvedValueOnce(true)
        mocks.generateJWT.mockReturnValueOnce('signed-jwt-token')

        const response = await request(app)
            .post('/api/v1/auth/login')
            .send(credentials)

        expect(response.status).toBe(200)
        expect(response.headers['content-type']).toMatch(/text\/html/)
        expect(response.text).toBe('signed-jwt-token')
        expect(mocks.findOne).toHaveBeenCalledWith({ email: credentials.email })
        expect(mocks.comparePassword).toHaveBeenCalledWith(
            credentials.password,
            'hashed-password',
        )
        expect(mocks.generateJWT).toHaveBeenCalledWith({ id: 'user-id' })
    })
})
