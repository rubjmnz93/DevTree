import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
    findOne: vi.fn(),
    save: vi.fn(),
    hashPassword: vi.fn(),
    instances: [] as Array<Record<string, unknown>>,
}))

vi.mock('../../src/models/User', () => {
    class MockUser {
        [key: string]: unknown

        constructor(body: Record<string, unknown>) {
            Object.assign(this, body)
            mocks.instances.push(this)
        }

        save = mocks.save
    }

    return {
        default: Object.assign(MockUser, { findOne: mocks.findOne }),
    }
})

vi.mock('../../src/utils/auth', () => ({
    hashPassword: mocks.hashPassword,
}))

import app from '../../src/server'

const validUser = {
    handle: 'Example Handle',
    name: 'Example User',
    email: 'user@example.com',
    password: 'secret1',
}

describe('POST /api/v1/auth/register', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mocks.instances.length = 0
        mocks.findOne.mockResolvedValue(null)
        mocks.save.mockResolvedValue(undefined)
        mocks.hashPassword.mockResolvedValue('hashed-password')
    })

    it('rejects invalid registration data without accessing the database', async () => {
        const response = await request(app)
            .post('/api/v1/auth/register')
            .send({
                handle: '',
                name: '',
                email: 'not-an-email',
                password: '123',
            })

        expect(response.status).toBe(400)
        expect(response.body.errors).toHaveLength(4)
        expect(mocks.findOne).not.toHaveBeenCalled()
        expect(mocks.save).not.toHaveBeenCalled()
    })

    it('rejects an already registered email', async () => {
        mocks.findOne.mockResolvedValueOnce({ email: validUser.email })

        const response = await request(app)
            .post('/api/v1/auth/register')
            .send(validUser)

        expect(response.status).toBe(409)
        expect(response.body).toEqual({ error: 'User already exists' })
        expect(mocks.findOne).toHaveBeenCalledOnce()
        expect(mocks.findOne).toHaveBeenCalledWith({ email: validUser.email })
        expect(mocks.save).not.toHaveBeenCalled()
    })

    it('rejects an already registered handle', async () => {
        mocks.findOne
            .mockResolvedValueOnce(null)
            .mockResolvedValueOnce({ handle: 'examplehandle' })

        const response = await request(app)
            .post('/api/v1/auth/register')
            .send(validUser)

        expect(response.status).toBe(409)
        expect(response.body).toEqual({ error: 'Handle already exists' })
        expect(mocks.findOne).toHaveBeenNthCalledWith(2, { handle: 'examplehandle' })
        expect(mocks.save).not.toHaveBeenCalled()
    })

    it('normalizes the handle, hashes the password and creates the user', async () => {
        const response = await request(app)
            .post('/api/v1/auth/register')
            .send(validUser)

        expect(response.status).toBe(201)
        expect(response.body).toEqual({ message: 'User registered successfully' })
        expect(mocks.findOne).toHaveBeenNthCalledWith(1, { email: validUser.email })
        expect(mocks.findOne).toHaveBeenNthCalledWith(2, { handle: 'examplehandle' })
        expect(mocks.hashPassword).toHaveBeenCalledWith(validUser.password)
        expect(mocks.instances).toHaveLength(1)
        expect(mocks.instances[0]).toMatchObject({
            ...validUser,
            handle: 'examplehandle',
            password: 'hashed-password',
        })
        expect(mocks.save).toHaveBeenCalledOnce()
    })
})
