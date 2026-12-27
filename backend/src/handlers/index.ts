import User from '../models/User'
import slug from 'slug'
import { Request, Response } from 'express'
import { hashPassword, comparePassword } from '../utils/auth'
import { generateJWT } from '../utils/jwt'

export const CreateUserHandler = async (req: Request, res: Response) => {
    const { email, password } = req.body
    const userExists = await User.findOne({ email })
    if (userExists) {
        const error = new Error('User already exists')
        return res.status(409).json({ error: error.message })
    }

    const handle = slug(req.body.handle, '')
    const handleExists = await User.findOne({ handle })
    if (handleExists) {
        const error = new Error('Handle already exists')
        return res.status(409).json({ error: error.message })
    }

    const user = new User(req.body)

    user.password = await hashPassword(password)
    user.handle = handle

    await user.save()
    res.status(201).json({
        message: 'User registered successfully'
    })
}

export const ValidateUserHandler = async (req: Request, res: Response) => {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
        const error = new Error('User or password is incorrect')
        return res.status(401).json({ error: error.message })
    }

    const isMatch = await comparePassword(password, user.password)
    if (!isMatch) {
        const error = new Error('User or password is incorrect')
        return res.status(401).json({ error: error.message })
    }

    const token = generateJWT({ id: user.id })

    res.status(200).send(token)
}