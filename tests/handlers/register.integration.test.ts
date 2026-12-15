import request from 'supertest'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import app from '../../src/server'
import User from '../../src/models/User'
import { comparePassword } from '../../src/utils/auth'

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
})
