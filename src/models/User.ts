import mongoose, { Schema } from 'mongoose'

interface IUser {
    handle: string
    name: string
    email: string
    password: string
    isActive: boolean
    createdAt: Date
}

const userSchema = new Schema({
    handle: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
})

const User = mongoose.model<IUser>('User', userSchema)

export default User