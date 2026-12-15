import request from 'supertest'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import app from '../../src/server'
import User from '../../src/models/User'
import { comparePassword, hashPassword } from '../../src/utils/auth'

describe('POST /api/v1/auth/register with MongoDB', () => {
    let mongoServer: MongoMemoryServer

    beforeAll(async () => {
        mongoServer = await MongoMemoryServer.create()
        await mongoose.connect(mongoServer.getUri())
    })

    beforeEach(async () => {
        await User.deleteMany({})
    })

    afterAll(async () => {
        await mongoose.disconnect()
        await mongoServer.stop()
    })

    it('persists the user in the test database', async () => {
        const response = await request(app)
            .post('/api/v1/auth/register')
            .send({
                handle: 'Example User',
                name: 'Example User',
                email: 'user@example.com',
                password: 'secret1',
            })

        expect(response.status).toBe(201)

        const savedUser = await User.findOne({ email: 'user@example.com' }).lean()

        expect(savedUser).toMatchObject({
            handle: 'exampleuser',
            name: 'Example User',
            email: 'user@example.com',
            isActive: true,
        })
        expect(savedUser?.password).not.toBe('secret1')
        await expect(comparePassword('secret1', savedUser?.password as string)).resolves.toBe(true)
    })

    it('rejects invalid registration data without persisting a user', async () => {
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
        await expect(User.countDocuments()).resolves.toBe(0)
    })

    it('logs in a persisted user with valid credentials', async () => {
        await User.create({
            handle: 'exampleuser',
            name: 'Example User',
            email: 'user@example.com',
            password: await hashPassword('secret1'),
        })

        const response = await request(app)
            .post('/api/v1/auth/login')
            .send({
                email: 'user@example.com',
                password: 'secret1',
            })

        expect(response.status).toBe(200)
        expect(response.body).toEqual({ message: 'User logged in successfully' })
    })
})
