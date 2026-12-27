import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
    sign: vi.fn(),
}))

vi.mock('jsonwebtoken', () => ({
    default: { sign: mocks.sign },
}))

import { generateJWT } from '../../src/utils/jwt'

describe('generateJWT', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        process.env.JWT_SECRET = 'test-secret'
    })

    it('signs a payload with the configured secret and expiration', () => {
        mocks.sign.mockReturnValueOnce('signed-token')

        const token = generateJWT({ id: 'user-id' })

        expect(token).toBe('signed-token')
        expect(mocks.sign).toHaveBeenCalledWith(
            { id: 'user-id' },
            'test-secret',
            { expiresIn: '1h' },
        )
    })
})
