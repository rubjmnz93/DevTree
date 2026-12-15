import { Router } from 'express'
import { CreateUserHandler } from './handlers'
import { body } from 'express-validator'

const router = Router()

router.post('/auth/register', [
    body('handle').notEmpty().withMessage('Handle is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('name').notEmpty().withMessage('Name is required')
], CreateUserHandler)

export default router