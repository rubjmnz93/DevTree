import { describe, expect, it } from 'vitest'
import { comparePassword, hashPassword } from '../../src/utils/auth'

describe('password helpers', () => {
    it('hashes a password into a different value', async () => {
        const password = 'secret1'

        const hashedPassword = await hashPassword(password)

        expect(hashedPassword).not.toBe(password)
        expect(hashedPassword).toMatch(/^\$2[aby]\$/)
    })

    it('matches the correct password and rejects an incorrect password', async () => {
        const hashedPassword = await hashPassword('secret1')

        await expect(comparePassword('secret1', hashedPassword)).resolves.toBe(true)
        await expect(comparePassword('wrong-password', hashedPassword)).resolves.toBe(false)
    })
})
